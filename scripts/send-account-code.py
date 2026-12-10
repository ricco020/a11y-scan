#!/usr/bin/env python3
"""Send one user-requested sign-in code without putting it in arguments or logs."""
import json, os, re, smtplib, socket, ssl, subprocess, sys
from email.message import EmailMessage
from email.utils import formatdate, make_msgid

try:
    import dkim
    data = json.load(sys.stdin)
    address, code = data['email'], data['code']
    if len(address) > 254 or not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', address) or not re.fullmatch(r'\d{8}', code):
        raise ValueError('invalid input')
    message = EmailMessage()
    message['From'] = 'Siteaccesscheck <ventes@m.coldwa.st>'
    message['To'] = address
    message['Subject'] = 'Your Siteaccesscheck sign-in code'
    message['Date'] = formatdate(localtime=True)
    message['Message-ID'] = make_msgid(domain='m.coldwa.st')
    message.set_content('Your Siteaccesscheck sign-in code: ' + code + '\n\nIt expires in 10 minutes and can be used once. If you did not request it, ignore this message.\n')
    raw = message.as_bytes()
    with open(os.path.expanduser('~/.config/factories/dkim-m-coldwa-st.pem'), 'rb') as f:
        signature = dkim.sign(raw, b's1', b'm.coldwa.st', f.read(), include_headers=[b'From', b'To', b'Subject', b'Date', b'Message-ID'])
    domain = address.rsplit('@', 1)[1]
    result = subprocess.run(['dig', '+short', '+time=2', '+tries=1', 'MX', domain], capture_output=True, text=True, timeout=4, check=True)
    mx = sorted((int(row.split()[0]), row.split()[1].rstrip('.')) for row in result.stdout.splitlines() if len(row.split()) == 2)
    if not mx:
        mx = [(0, domain)]
    for _, host in mx[:3]:
        try:
            ip = socket.getaddrinfo(host, 25, socket.AF_INET)[0][4][0]
            with smtplib.SMTP(ip, 25, timeout=8) as smtp:
                smtp._host = host  # verify TLS certificate against the MX name, not its IPv4 address
                smtp.ehlo('vmi3693635.contaboserver.net')
                if not smtp.has_extn('starttls'):
                    continue
                smtp.starttls(context=ssl.create_default_context()); smtp.ehlo('vmi3693635.contaboserver.net')
                smtp.sendmail('ventes@m.coldwa.st', [address], signature + raw)
            sys.exit(0)
        except (OSError, smtplib.SMTPException):
            continue
    sys.exit(1)
except Exception:
    sys.exit(1)
