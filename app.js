// ==============================
// AI Avatar Dance Workout - Work 7
// EE06 Pancheewa Maikun
// ==============================

const videoElement = document.getElementById('webcam');
const canvasElement = document.getElementById('output');
const canvasCtx = canvasElement.getContext('2d');
const avatarCanvas = document.getElementById('avatarCanvas');
const avatarCtx = avatarCanvas.getContext('2d');
const avatarImg = document.getElementById('avatarImg');

const btnStart = document.getElementById('btnStart');
const btnStop = document.getElementById('btnStop');
const btnRecord = document.getElementById('btnRecord');
const btnDownload = document.getElementById('btnDownload');
const statusEl = document.getElementById('status');
const motionStatus = document.getElementById('motionStatus');
const timerEl = document.getElementById('timer');
const recordStatus = document.getElementById('recordStatus');

let camera = null;
let pose = null;
let isRunning = false;
let startTime = null;
let timerInterval = null;
let mediaRecorder = null;
let recordedChunks = [];
let isRecording = false;

// Resize canvases
function resizeCanvases() {
  const videoRect = videoElement.parentElement.getBoundingClientRect();
  canvasElement.width = videoRect.width;
  canvasElement.height = videoRect.height;
  avatarCanvas.width = videoRect.width;
  avatarCanvas.height = videoRect.height;
}

window.addEventListener('resize', resizeCanvases);

// Timer
function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const min = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const sec = String(elapsed % 60).padStart(2, '0');
    timerEl.textContent = `${min}:${sec}`;
  }, 200);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerEl.textContent = '00:00';
}

// Draw pose skeleton on camera
function drawPose(results) {
  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

  // Mirror
  canvasCtx.translate(canvasElement.width, 0);
  canvasCtx.scale(-1, 1);

  if (results.poseLandmarks) {
    drawConnectors(canvasCtx, results.poseLandmarks, POSE_CONNECTIONS, {
      color: '#c084fc',
      lineWidth: 3
    });
    drawLandmarks(canvasCtx, results.poseLandmarks, {
      color: '#ff6b9d',
      lineWidth: 1,
      radius: 4
    });
  }
  canvasCtx.restore();
}

// ========== CAT AVATAR (วาดใหม่ทั้งหมดจาก Pose) ==========
function drawCatAvatar(results) {
  const ctx = avatarCtx;
  const w = avatarCanvas.width;
  const h = avatarCanvas.height;

  // Background
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#1e1b4b');
  grad.addColorStop(1, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  if (!results.poseLandmarks) {
    // Idle message
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText('🐱 ยืนตรงหน้ากล้องเพื่อเริ่มเต้น', w / 2, h / 2);
    motionStatus.textContent = 'Waiting for pose...';
    motionStatus.className = 'status motion';
    return;
  }

  const lm = results.poseLandmarks;

  // Helper: แปลง landmark → พิกัดบน canvas (mirror)
  function p(i) {
    return {
      x: (1 - lm[i].x) * w,
      y: lm[i].y * h
    };
  }

  // Key points
  const nose = p(0);
  const leftEar = p(7);
  const rightEar = p(8);
  const leftShoulder = p(11);
  const rightShoulder = p(12);
  const leftElbow = p(13);
  const rightElbow = p(14);
  const leftWrist = p(15);
  const rightWrist = p(16);
  const leftHip = p(23);
  const rightHip = p(24);
  const leftKnee = p(25);
  const rightKnee = p(26);
  const leftAnkle = p(27);
  const rightAnkle = p(28);

  // ขนาดหัวประมาณจากระยะไหล่
  const shoulderDist = Math.hypot(leftShoulder.x - rightShoulder.x, leftShoulder.y - rightShoulder.y);
  const headSize = Math.max(40, Math.min(90, shoulderDist * 0.55));

  // ===== วาดร่างกาย (ตัวแมว) =====
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // ลำตัว (จากไหล่ลงไปถึงสะโพก)
  const bodyTopX = (leftShoulder.x + rightShoulder.x) / 2;
  const bodyTopY = (leftShoulder.y + rightShoulder.y) / 2;
  const bodyBottomX = (leftHip.x + rightHip.x) / 2;
  const bodyBottomY = (leftHip.y + rightHip.y) / 2;

  // ลำตัวเป็นรูปไข่
  ctx.beginPath();
  ctx.ellipse(
    (bodyTopX + bodyBottomX) / 2,
    (bodyTopY + bodyBottomY) / 2,
    shoulderDist * 0.35,
    Math.abs(bodyBottomY - bodyTopY) * 0.55,
    0, 0, Math.PI * 2
  );
  ctx.fillStyle = '#d4a574'; // สีขนแมว
  ctx.fill();
  ctx.strokeStyle = '#b8956a';
  ctx.lineWidth = 3;
  ctx.stroke();

  // ===== แขน =====
  function drawLimb(start, mid, end, thickness) {
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.quadraticCurveTo(mid.x, mid.y, end.x, end.y);
    ctx.strokeStyle = '#d4a574';
    ctx.lineWidth = thickness;
    ctx.stroke();

    // อุ้งเท้า
    ctx.beginPath();
    ctx.arc(end.x, end.y, thickness * 0.7, 0, Math.PI * 2);
    ctx.fillStyle = '#f5d0a9';
    ctx.fill();
  }

  // แขนซ้าย-ขวา
  drawLimb(leftShoulder, leftElbow, leftWrist, 14);
  drawLimb(rightShoulder, rightElbow, rightWrist, 14);

  // ===== ขา =====
  drawLimb(leftHip, leftKnee, leftAnkle, 16);
  drawLimb(rightHip, rightKnee, rightAnkle, 16);

  // ===== หัวแมว =====
  const headX = nose.x;
  const headY = nose.y - headSize * 0.15;

  // ใบหน้า
  ctx.beginPath();
  ctx.arc(headX, headY, headSize, 0, Math.PI * 2);
  ctx.fillStyle = '#e8c39e';
  ctx.fill();
  ctx.strokeStyle = '#c4a07a';
  ctx.lineWidth = 3;
  ctx.stroke();

  // หูซ้าย
  ctx.beginPath();
  ctx.moveTo(headX - headSize * 0.7, headY - headSize * 0.3);
  ctx.lineTo(headX - headSize * 1.05, headY - headSize * 1.15);
  ctx.lineTo(headX - headSize * 0.25, headY - headSize * 0.7);
  ctx.closePath();
  ctx.fillStyle = '#e8c39e';
  ctx.fill();
  ctx.stroke();

  // หูขวา
  ctx.beginPath();
  ctx.moveTo(headX + headSize * 0.7, headY - headSize * 0.3);
  ctx.lineTo(headX + headSize * 1.05, headY - headSize * 1.15);
  ctx.lineTo(headX + headSize * 0.25, headY - headSize * 0.7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // หูด้านใน (ชมพู)
  ctx.beginPath();
  ctx.moveTo(headX - headSize * 0.65, headY - headSize * 0.4);
  ctx.lineTo(headX - headSize * 0.9, headY - headSize * 0.95);
  ctx.lineTo(headX - headSize * 0.35, headY - headSize * 0.65);
  ctx.closePath();
  ctx.fillStyle = '#f9a8d4';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(headX + headSize * 0.65, headY - headSize * 0.4);
  ctx.lineTo(headX + headSize * 0.9, headY - headSize * 0.95);
  ctx.lineTo(headX + headSize * 0.35, headY - headSize * 0.65);
  ctx.closePath();
  ctx.fill();

  // ตา
  const eyeOffsetX = headSize * 0.35;
  const eyeOffsetY = headSize * 0.1;
  const eyeR = headSize * 0.18;

  // ตาขาว
  ctx.beginPath();
  ctx.arc(headX - eyeOffsetX, headY - eyeOffsetY, eyeR, 0, Math.PI * 2);
  ctx.arc(headX + eyeOffsetX, headY - eyeOffsetY, eyeR, 0, Math.PI * 2);
  ctx.fillStyle = 'white';
  ctx.fill();

  // ตาดำ
  ctx.beginPath();
  ctx.arc(headX - eyeOffsetX, headY - eyeOffsetY, eyeR * 0.55, 0, Math.PI * 2);
  ctx.arc(headX + eyeOffsetX, headY - eyeOffsetY, eyeR * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = '#1e293b';
  ctx.fill();

  // ไฮไลท์ตา
  ctx.beginPath();
  ctx.arc(headX - eyeOffsetX - 3, headY - eyeOffsetY - 3, eyeR * 0.2, 0, Math.PI * 2);
  ctx.arc(headX + eyeOffsetX - 3, headY - eyeOffsetY - 3, eyeR * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = 'white';
  ctx.fill();

  // จมูก
  ctx.beginPath();
  ctx.moveTo(headX, headY + headSize * 0.15);
  ctx.lineTo(headX - 6, headY + headSize * 0.28);
  ctx.lineTo(headX + 6, headY + headSize * 0.28);
  ctx.closePath();
  ctx.fillStyle = '#f9a8d4';
  ctx.fill();

  // ปาก
  ctx.beginPath();
  ctx.arc(headX - 5, headY + headSize * 0.35, 5, 0, Math.PI);
  ctx.arc(headX + 5, headY + headSize * 0.35, 5, 0, Math.PI);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.stroke();

  // หนวด
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  [-1, 1].forEach(side => {
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(headX + side * headSize * 0.5, headY + headSize * 0.2 + i * 6);
      ctx.lineTo(headX + side * headSize * 1.3, headY + headSize * 0.15 + i * 10);
      ctx.stroke();
    }
  });

  // สถานะ
  const armHeight = (leftWrist.y + rightWrist.y) / 2;
  if (armHeight < bodyTopY - 30) {
    motionStatus.textContent = '🔥 Dancing Hard!';
    motionStatus.className = 'status active';
  } else {
    motionStatus.textContent = 'Pose detected - ขยับแขนได้เลย';
    motionStatus.className = 'status motion';
  }
}

// MediaPipe results callback
function onResults(results) {
  drawPose(results);
  drawCatAvatar(results);
}

// Initialize Pose
function initPose() {
  pose = new Pose({
    locateFile: (file) => {
      return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
    }
  });

  pose.setOptions({
    modelComplexity: 1,
    smoothLandmarks: true,
    enableSegmentation: false,
    smoothSegmentation: false,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5
  });

  pose.onResults(onResults);
}

// Start Camera
async function startCamera() {
  if (isRunning) return;

  try {
    statusEl.textContent = 'Starting...';
    statusEl.className = 'status';

    resizeCanvases();
    initPose();

    camera = new Camera(videoElement, {
      onFrame: async () => {
        if (pose) {
          await pose.send({ image: videoElement });
        }
      },
      width: 640,
      height: 480
    });

    await camera.start();
    isRunning = true;

    btnStart.disabled = true;
    btnStop.disabled = false;
    btnRecord.disabled = false;
    statusEl.textContent = 'Live';
    statusEl.className = 'status active';
    startTimer();
  } catch (err) {
    console.error(err);
    statusEl.textContent = 'Camera Error';
    alert('ไม่สามารถเปิดกล้องได้ กรุณาอนุญาตการใช้กล้องและใช้ HTTPS หรือ localhost');
  }
}

// Stop
function stopCamera() {
  if (camera) {
    camera.stop();
  }
  isRunning = false;
  btnStart.disabled = false;
  btnStop.disabled = true;
  btnRecord.disabled = true;
  if (isRecording) stopRecording();
  statusEl.textContent = 'Stopped';
  statusEl.className = 'status';
  motionStatus.textContent = 'Waiting...';
  stopTimer();

  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
  avatarCtx.clearRect(0, 0, avatarCanvas.width, avatarCanvas.height);
}

// Recording
function startRecording() {
  if (!isRunning) return;

  recordedChunks = [];
  const stream = avatarCanvas.captureStream(30);

  mediaRecorder = new MediaRecorder(stream, {
    mimeType: 'video/webm;codecs=vp9'
  });

  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) recordedChunks.push(e.data);
  };

  mediaRecorder.onstop = () => {
    btnDownload.disabled = false;
    recordStatus.textContent = 'Recording ready to download';
  };

  mediaRecorder.start(100);
  isRecording = true;
  btnRecord.textContent = '⏹ Stop Recording';
  btnRecord.classList.add('recording');
  recordStatus.textContent = 'Recording...';
  statusEl.textContent = 'Recording';
  statusEl.className = 'status recording';
}

function stopRecording() {
  if (mediaRecorder && isRecording) {
    mediaRecorder.stop();
    isRecording = false;
    btnRecord.textContent = '⏺ Start Recording';
    btnRecord.classList.remove('recording');
    statusEl.textContent = 'Live';
    statusEl.className = 'status active';
  }
}

function toggleRecord() {
  if (isRecording) {
    stopRecording();
  } else {
    startRecording();
  }
}

function downloadVideo() {
  if (recordedChunks.length === 0) return;
  const blob = new Blob(recordedChunks, { type: 'video/webm' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `avatar-dance-${Date.now()}.webm`;
  a.click();
  URL.revokeObjectURL(url);
}

// Event listeners
btnStart.addEventListener('click', startCamera);
btnStop.addEventListener('click', stopCamera);
btnRecord.addEventListener('click', toggleRecord);
btnDownload.addEventListener('click', downloadVideo);

console.log('AI Avatar Dance Workout ready 🐱 (New interactive cat avatar)');
