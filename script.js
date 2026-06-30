// Dữ liệu học sinh mẫu
const dataHocSinh = {
    "79039920": {
        hoTen: "PHẠM TIẾN DŨNG",
        Scores: { Toán: 8.50, "Ngữ Văn": 7.50, "Tin Học": 8.25, "Tiếng Anh": 7.25 }
    },
    // Thí sinh thi môn khác để demo tính năng tự động nhảy màu và môn học
    "79039820": {
        hoTen: "Võ Thị Huyền Trang",
        Scores: { Toán: 5.75, "Ngữ Văn": 6.75, "Lịch Sử": 8.25, "Địa Lí": 7.50 }
    },
    "79039921": {
        hoTen: "PHẠM TIẾN DŨNG",
        Scores: { Toán: 8.0 , "Ngữ Văn": 7.75, "Tin Học": 8.25, "Tiếng Anh": 7.25 }
    }
};

let currentCaptcha = "";

// Hàm tạo CAPTCHA lượn sóng
function generateCaptcha() {
    const canvas = document.getElementById('captchaCanvas');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Vẽ chấm bi nhiễu
    for(let i=0; i<80; i++) {
        ctx.beginPath();
        ctx.arc(Math.random()*canvas.width, Math.random()*canvas.height, Math.random()*2.5, 0, 2*Math.PI);
        ctx.fillStyle = ['#ffadad', '#a0c4ff', '#fdffb6', '#caffbf', '#bdb2ff'][Math.floor(Math.random()*5)];
        ctx.fill();
    }

    // Vẽ đường lượn sóng
    for(let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(0, Math.random() * canvas.height);
        ctx.bezierCurveTo(canvas.width/3, Math.random()*canvas.height, (canvas.width/3)*2, Math.random()*canvas.height, canvas.width, Math.random()*canvas.height);
        ctx.strokeStyle = `rgba(${Math.random()*200}, ${Math.random()*200}, ${Math.random()*200}, 0.6)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }

    const chars = "3456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    let captcha = "";
    const colors = ['#dc2626', '#16a34a', '#2563eb', '#ca8a04', '#475569', '#9333ea'];
    
    for(let i = 0; i < 6; i++) { 
        const char = chars.charAt(Math.floor(Math.random() * chars.length));
        captcha += char;
        ctx.font = 'bold 32px "Comic Sans MS", cursive, sans-serif';
        ctx.fillStyle = colors[i % colors.length];
        
        const x = 30 + (i * 35);
        const y = 45 + Math.random() * 12 - 6; 
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.random() * 0.5 - 0.25);
        ctx.fillText(char, 0, 0);
        ctx.restore();
    }
    currentCaptcha = captcha;
}

window.onload = function() {
    generateCaptcha();
};

function traCuu() {
    const sbd = document.getElementById("sbdInput").value.trim();
    const inputCaptcha = document.getElementById("captchaInput").value.trim();
    const resultArea = document.getElementById("resultArea");
    const errorMsg = document.getElementById("errorMsg");

    errorMsg.innerText = "";
    resultArea.classList.add("hidden");
    
    if (sbd === "") {
        errorMsg.innerText = "Vui lòng nhập Số báo danh.";
        return;
    }

    if (inputCaptcha.toLowerCase() !== currentCaptcha.toLowerCase()) {
        errorMsg.innerText = "Mã xác nhận không đúng. Vui lòng thử lại!";
        generateCaptcha(); 
        document.getElementById("captchaInput").value = "";
        return;
    }

    const hocSinh = dataHocSinh[sbd];

    if (hocSinh) {
        // Điền thông tin cá nhân
        document.getElementById("resSBD").innerText = sbd;
        document.getElementById("resHoTen").innerText = hocSinh.hoTen;

        // Tự động tạo các ô điểm dựa trên môn thi của học sinh
        const scoreGrid = document.getElementById("scoreGrid");
        scoreGrid.innerHTML = ""; // Xóa kết quả cũ
        
        const colorClasses = ['box-blue', 'box-green', 'box-purple', 'box-yellow'];
        let colorIndex = 0;

        // Đọc từng môn trong dữ liệu và tạo box tương ứng
        for (const [subject, score] of Object.entries(hocSinh.Scores)) {
            const colorClass = colorClasses[colorIndex % colorClasses.length]; 
            
            const boxHTML = `
                <div class="score-box ${colorClass}">
                    <span class="subject-name">${subject}</span>
                    <span class="subject-score">${score.toFixed(2)}</span>
                </div>
            `;
            scoreGrid.innerHTML += boxHTML; 
            colorIndex++;
        }

        resultArea.classList.remove("hidden");
    } else {
        errorMsg.innerText = "Không tìm thấy kết quả. Vui lòng kiểm tra lại Số báo danh.";
    }
}

document.getElementById("sbdInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("captchaInput").focus();
    }
});
document.getElementById("captchaInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        traCuu();
    }
});