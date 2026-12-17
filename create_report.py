#!/usr/bin/env python3
"""
Generate Report PDF for Work 7 - AI Avatar Dance Workout
EE06 Pancheewa Maikun
"""

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm, cm
from reportlab.lib.colors import HexColor, white, black
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    Image, PageBreak, ListFlowable, ListItem, KeepTogether
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

OUTPUT = "/home/workdir/artifacts/avatar-dance-workout/Report_Work7_Avatar_Dance_Workout.pdf"
AVATAR_IMG = "/home/workdir/artifacts/avatar-dance-workout/assets/avatar-cat.jpg"

# Colors
PRIMARY = HexColor("#ff6b9d")
PURPLE = HexColor("#c084fc")
DARK = HexColor("#0f0f13")
PANEL = HexColor("#1a1a24")
MUTED = HexColor("#64748b")
SUCCESS = HexColor("#4ade80")

def create_styles():
    styles = getSampleStyleSheet()

    styles.add(ParagraphStyle(
        name='MainTitle',
        fontSize=22,
        leading=28,
        alignment=TA_CENTER,
        textColor=PRIMARY,
        spaceAfter=6,
        fontName='Helvetica-Bold'
    ))

    styles.add(ParagraphStyle(
        name='SubTitle',
        fontSize=12,
        leading=16,
        alignment=TA_CENTER,
        textColor=MUTED,
        spaceAfter=20
    ))

    styles.add(ParagraphStyle(
        name='SectionHead',
        fontSize=14,
        leading=18,
        textColor=PRIMARY,
        spaceBefore=16,
        spaceAfter=8,
        fontName='Helvetica-Bold'
    ))

    styles.add(ParagraphStyle(
        name='BodyTextThai',
        fontSize=10.5,
        leading=15,
        alignment=TA_JUSTIFY,
        textColor=black,
        spaceAfter=8
    ))

    styles.add(ParagraphStyle(
        name='BulletText',
        fontSize=10.5,
        leading=14,
        leftIndent=15,
        spaceAfter=4
    ))

    styles.add(ParagraphStyle(
        name='Footer',
        fontSize=8,
        textColor=MUTED,
        alignment=TA_CENTER
    ))

    styles.add(ParagraphStyle(
        name='TableHeader',
        fontSize=10,
        fontName='Helvetica-Bold',
        textColor=white,
        alignment=TA_CENTER
    ))

    styles.add(ParagraphStyle(
        name='TableCell',
        fontSize=9.5,
        leading=12,
        alignment=TA_LEFT
    ))

    return styles

def build_report():
    doc = SimpleDocTemplate(
        OUTPUT,
        pagesize=A4,
        rightMargin=18*mm,
        leftMargin=18*mm,
        topMargin=15*mm,
        bottomMargin=15*mm
    )

    styles = create_styles()
    story = []

    # ========== PAGE 1: Cover / Overview ==========
    story.append(Spacer(1, 15*mm))
    story.append(Paragraph("Work 7 : AI (Avatar Dance Workout)", styles['MainTitle']))
    story.append(Paragraph("Real-time Pose Detection + Cat Avatar Dance System", styles['SubTitle']))

    # Info table
    info_data = [
        [Paragraph("<b>Student</b>", styles['TableCell']), Paragraph("EE06 Pancheewa Maikun", styles['TableCell'])],
        [Paragraph("<b>Assignment</b>", styles['TableCell']), Paragraph("LW6 Work 7 · Avatar Dance Workout", styles['TableCell'])],
        [Paragraph("<b>Date</b>", styles['TableCell']), Paragraph("December 2026", styles['TableCell'])],
        [Paragraph("<b>GitHub</b>", styles['TableCell']), Paragraph("https://github.com/YOUR_USERNAME/avatar-dance-workout", styles['TableCell'])],
    ]

    info_table = Table(info_data, colWidths=[40*mm, 120*mm])
    info_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, -1), HexColor("#f1f5f9")),
        ('BACKGROUND', (1, 0), (1, -1), white),
        ('BOX', (0, 0), (-1, -1), 0.5, HexColor("#e2e8f0")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, HexColor("#e2e8f0")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(info_table)
    story.append(Spacer(1, 8*mm))

    # Avatar image
    if os.path.exists(AVATAR_IMG):
        img = Image(AVATAR_IMG, width=70*mm, height=70*mm)
        img.hAlign = 'CENTER'
        story.append(img)
        story.append(Paragraph("<i>Main Avatar: Realistic Tabby Cat (AI-generated from real photo)</i>", styles['SubTitle']))

    story.append(Paragraph("1. Project Overview", styles['SectionHead']))
    story.append(Paragraph(
        "This project implements a real-time AI Avatar Dance Workout application. "
        "The system uses the user's webcam and MediaPipe Pose to detect body landmarks, "
        "then maps the motion onto a cute tabby cat avatar that dances along with the user. "
        "It also includes a workout timer and the ability to record a video clip of the avatar performance.",
        styles['BodyTextThai']
    ))

    story.append(Paragraph("2. Requirements Coverage", styles['SectionHead']))

    req_data = [
        [Paragraph("<b>Requirement</b>", styles['TableHeader']),
         Paragraph("<b>Status</b>", styles['TableHeader']),
         Paragraph("<b>Implementation</b>", styles['TableHeader'])],
        [Paragraph("1. Avatar (Cartoon / Human-like)", styles['TableCell']),
         Paragraph("✅ Done", styles['TableCell']),
         Paragraph("Realistic-style tabby cat avatar based on real photo", styles['TableCell'])],
        [Paragraph("2. Camera", styles['TableCell']),
         Paragraph("✅ Done", styles['TableCell']),
         Paragraph("Webcam access via MediaPipe Camera Utils", styles['TableCell'])],
        [Paragraph("3. Motion Detection", styles['TableCell']),
         Paragraph("✅ Done", styles['TableCell']),
         Paragraph("MediaPipe Pose (33 body landmarks)", styles['TableCell'])],
        [Paragraph("4. Timer", styles['TableCell']),
         Paragraph("✅ Done", styles['TableCell']),
         Paragraph("Live workout timer (mm:ss format)", styles['TableCell'])],
        [Paragraph("5. Real-time + Video clip", styles['TableCell']),
         Paragraph("✅ Done", styles['TableCell']),
         Paragraph("Real-time mapping + MediaRecorder (.webm)", styles['TableCell'])],
    ]

    req_table = Table(req_data, colWidths=[55*mm, 25*mm, 85*mm])
    req_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), PRIMARY),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('BACKGROUND', (0, 1), (-1, 1), HexColor("#fdf2f8")),
        ('BACKGROUND', (0, 2), (-1, 2), white),
        ('BACKGROUND', (0, 3), (-1, 3), HexColor("#fdf2f8")),
        ('BACKGROUND', (0, 4), (-1, 4), white),
        ('BACKGROUND', (0, 5), (-1, 5), HexColor("#fdf2f8")),
        ('BOX', (0, 0), (-1, -1), 0.6, PRIMARY),
        ('INNERGRID', (0, 0), (-1, -1), 0.4, HexColor("#fbcfe8")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(req_table)

    # ========== PAGE 2 ==========
    story.append(PageBreak())

    story.append(Paragraph("3. System Architecture", styles['SectionHead']))
    story.append(Paragraph(
        "The application is a pure front-end web app (HTML + CSS + JavaScript). "
        "It loads MediaPipe Pose from CDN and runs entirely in the browser. "
        "No backend server is required.",
        styles['BodyTextThai']
    ))

    arch_data = [
        [Paragraph("<b>Layer</b>", styles['TableHeader']),
         Paragraph("<b>Technology</b>", styles['TableHeader']),
         Paragraph("<b>Responsibility</b>", styles['TableHeader'])],
        [Paragraph("UI", styles['TableCell']),
         Paragraph("HTML5 + CSS3", styles['TableCell']),
         Paragraph("Layout, controls, timer display", styles['TableCell'])],
        [Paragraph("Camera", styles['TableCell']),
         Paragraph("MediaPipe Camera Utils", styles['TableCell']),
         Paragraph("Access webcam & frame loop", styles['TableCell'])],
        [Paragraph("Motion Detection", styles['TableCell']),
         Paragraph("MediaPipe Pose", styles['TableCell']),
         Paragraph("Detect 33 body landmarks", styles['TableCell'])],
        [Paragraph("Avatar Rendering", styles['TableCell']),
         Paragraph("Canvas 2D API", styles['TableCell']),
         Paragraph("Position, scale, tilt the cat image", styles['TableCell'])],
        [Paragraph("Recording", styles['TableCell']),
         Paragraph("MediaRecorder API", styles['TableCell']),
         Paragraph("Capture avatar canvas as video clip", styles['TableCell'])],
    ]

    arch_table = Table(arch_data, colWidths=[40*mm, 50*mm, 75*mm])
    arch_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), PURPLE),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('BACKGROUND', (0, 1), (-1, -1), HexColor("#faf5ff")),
        ('BOX', (0, 0), (-1, -1), 0.6, PURPLE),
        ('INNERGRID', (0, 0), (-1, -1), 0.4, HexColor("#e9d5ff")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(arch_table)

    story.append(Paragraph("4. How the Avatar Moves", styles['SectionHead']))
    story.append(Paragraph(
        "From the 33 pose landmarks we extract key points (shoulders, hips, wrists). "
        "We calculate the body center and approximate body height to scale the cat avatar. "
        "The avatar is then drawn on a separate canvas with:",
        styles['BodyTextThai']
    ))
    story.append(Paragraph("• Position = body center (mirrored)", styles['BulletText']))
    story.append(Paragraph("• Scale = based on distance from camera (body height)", styles['BulletText']))
    story.append(Paragraph("• Tilt = difference between left & right shoulder height", styles['BulletText']))
    story.append(Paragraph("• Bounce animation = subtle vertical movement when arms are raised", styles['BulletText']))

    story.append(Paragraph("5. How to Use", styles['SectionHead']))
    story.append(Paragraph("1. Open the app on <b>localhost</b> or HTTPS", styles['BulletText']))
    story.append(Paragraph("2. Click <b>Start Camera</b> and allow permission", styles['BulletText']))
    story.append(Paragraph("3. Stand in front of the camera and start moving / dancing", styles['BulletText']))
    story.append(Paragraph("4. Watch the cat avatar follow your body pose in real-time", styles['BulletText']))
    story.append(Paragraph("5. (Optional) Click <b>Start Recording</b> → dance → Stop → Download the video clip", styles['BulletText']))

    story.append(Paragraph("6. Project Structure", styles['SectionHead']))
    story.append(Paragraph(
        "<font face='Courier' size='9'>"
        "avatar-dance-workout/<br/>"
        "├── index.html<br/>"
        "├── css/style.css<br/>"
        "├── js/app.js<br/>"
        "├── assets/avatar-cat.jpg<br/>"
        "├── README.md<br/>"
        "└── INSTALL.md"
        "</font>",
        styles['BodyTextThai']
    ))

    story.append(Paragraph("7. Conclusion", styles['SectionHead']))
    story.append(Paragraph(
        "The project successfully fulfills all required features of Work 7: "
        "Avatar, Camera, Motion Detection, Timer, and Real-time Video Clip recording. "
        "The chosen avatar is a realistic tabby cat generated from a real photo, "
        "making the experience fun and unique. The entire system runs client-side "
        "using modern web technologies and MediaPipe, making it easy to deploy and demonstrate.",
        styles['BodyTextThai']
    ))

    story.append(Spacer(1, 12*mm))
    story.append(Paragraph("— End of Report —", styles['SubTitle']))
    story.append(Paragraph("EE06 Pancheewa Maikun · December 2026", styles['Footer']))

    doc.build(story)
    print(f"✅ Report created: {OUTPUT}")

if __name__ == "__main__":
    build_report()
