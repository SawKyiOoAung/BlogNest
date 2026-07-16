<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: sans-serif; max-width: 600px; margin: 40px auto; color: #333; }
        .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #4F46E5;
            color: #ffffff !important;
            text-decoration: none;
            border-radius: 6px;
            margin: 24px 0;
        }
        .footer { margin-top: 32px; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <h2>Verify your email address</h2>

    <p>Thanks for registering. Click the button below to verify your email address.</p>
    <p>This link will expire in <strong>60 minutes</strong>.</p>

    <a href="{{$verificationUrl}}" class="button">
        Verify Email Address
    </a>

    <p>If you did not create an account, no further action is required.</p>

    <div class="footer">
        If the button doesn't work, copy and paste this link into your browser:<br>
        <span style="color:#4F46E5;">{{ $verificationUrl }}</span>
    </div>
</body>
</html>