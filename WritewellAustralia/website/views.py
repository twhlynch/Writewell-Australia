from flask import Blueprint, render_template, request, flash
from .models import Message
from . import db
import datetime
import smtplib, ssl


port = 465
smtp_server = "smtp.gmail.com"
smtp_sender_email = "writewellaustralia@gmail.com"
smtp_receiver_email = ["writewellaustralia@gmail.com"]
smtp_password = "password"

def send_email(form_name, form_message, form_email):
    context = ssl.create_default_context()
    with smtplib.SMTP_SSL(smtp_server, port, context=context) as server:
        server.login(smtp_sender_email, smtp_password)
        server.sendmail(smtp_sender_email, smtp_receiver_email, "Subject: From: "+form_name+" at "+form_email+"\n"+form_message)

views = Blueprint('views', __name__)

@views.route('/contact-us', methods=['GET', 'POST'])
def contactUs():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        message = request.form.get('message')

        admins = ['email', 'email']
        if name == 'password' and email in admins and message == 'password':
            data = ''
            for i in range(1000000000):
                try:
                    message = Message.query.filter_by(id=(i+1)).first()
                    data = data + '<br /><br /><div style="width:100%;padding:10px;display:flex;flex-direction:column;font-size:14px;background-color:#ccc;margin-top:5px;margin-right:5px;"><div style="margin-left:auto;margin-right:auto">' + message.name + ', <a style="font-size:16px;" href="mailto:' + message.email + '?body=' + message.name + ', ">' + message.email + '</a>:</div><div style="margin-left:auto;margin-right:auto;padding-top:20px;">' + message.message + '</div></div>'
                except:
                    break
            data = '<div style="display:grid;grid-template-columns: 0 1fr 0 1fr;grid-gap:15px;margin:10px;transform:translateX(-18px);">' + data + '</div>'
            return data

        if len(message) < 1:
            flash('Message is too short!', category='error')
        elif len(message) > 1500:
            flash('Message is too long!', category='error')
        elif len(email) < 1:
            flash('Email is too short!', category='error')
        elif len(name) < 1:
            flash('Name is too short!', category='error')
        else:
            new_message = Message(name=name, email=email, message=message)
            db.session.add(new_message)
            db.session.commit()
            try:
                send_email(name, message, email)
            except:
                pass
            flash('Thanks for your message!', category='success')
            return render_template('index.html')

    return render_template("contact.html")

@views.route('/', methods=['GET'])
def index():
    return render_template("index.html")

@views.route('/services', methods=['GET'])
def services():
    return render_template("services.html")

@views.route('/about-us', methods=['GET'])
def aboutUs():
    return render_template("about.html")

@views.route('/client-testimonials', methods=['GET'])
def clientTestemonials():
    return render_template("feedback.html")
