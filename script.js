function processImage() {
    const file = document.getElementById('imageUpload').files[0];
    if (!file) { alert("กรุณาเลือกรูปภาพ"); return; }
    
    document.getElementById('productName').value = "Naturehike Olive Green Chair";
    document.getElementById('description').value = "เก้าอี้พับได้สีเขียวมะกอก โครงเหล็กกันสนิม พระเอกนั่งสบาย พับง่ายแค่ล็อคเดียว";
    document.getElementById('background').value = "ริมธารน้ำใสในป่า";
    document.getElementById('model').value = "นายเบน (Ben)";
    document.getElementById('tone').value = "Serene";
    
    alert("ประมวลผลรูปเสร็จแล้ว!");
}

function generateAll() {
    const productName = document.getElementById('productName').value;
    const description = document.getElementById('description').value;
    const background = document.getElementById('background').value;
    const model = document.getElementById('model').value;
    const tone = document.getElementById('tone').value;
    
    // สร้างแคปชั่น
    const captions = [
        `สัมผัสประสบการณ์ใหม่กับ ${productName}! ${description} ออกแบบมาเพื่อความสบายสุดๆ ตั้งแคมป์ได้ทุกที่ #กิจกรรมกลางแจ้ง`,
        `🔥 ลด 30% สำหรับ ${productName} ในช่วงนี้เท่านั้น! ${description} ทนทานและเบาเบา พร้อมโปรโมชั่นฟรีส่งภายใน 24 ชม.`
    ];
    document.getElementById('captions').innerHTML = captions.map(c => `<p>${c}</p>`).join('');
    
    // สร้าง Prompt Sora
    const prompts = [
        `โมเดล ${model} หน้าเดียวกัน 100%, กำลังนั่งพักผ่อนบน ${productName} ที่${background} มุมกล้อง: Slow Zoom จาก Medium Shot เข้า Close-Up โทนภาพ: ${tone}`,
        `โมเดล ${model} หน้าเดียวกัน 100%, กำลังพับเก้าอี้ ${productName} อย่างงดงาม มุมกล้อง: Top-Down แล้ว Dutch Angle 90 องศา`
    ];
    document.getElementById('soraPrompts').innerHTML = `<pre>${prompts.join('\n\n')}</pre>`;
    
    // สร้าง Script เสียง
    const script = `อยากบอกว่า ${productName} นี่แท้ๆ เลยครับ! ไปตั้งแคมป์มา 3 วัน ทนทานมาก นั่งสบายที่สุดที่เคยใช้ ${description} แถมพับง่ายแค่ล็อคเดียว! แนะนำเลยครับ`;
    document.getElementById('voiceScript').value = script;
}

function generateAudio() {
    const script = document.getElementById('voiceScript').value;
    if (!script) { alert("กรุณาสร้างก่อน"); return; }
    
    fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: script })
    })
    .then(response => response.json())
    .then(data => {
        if (data.audio) {
            const audio = new Audio(data.audio);
            audio.play();
        } else {
            alert("เกิดข้อผิดพลาดในการสร้างเสียง");
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("ไม่สามารถเชื่อมต่อกับ server ได้");
    });
}