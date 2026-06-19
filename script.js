// Dữ liệu học sinh mô phỏng cho 30 học sinh
// Dưới đây là 3 ví dụ, bạn hãy tự sao chép và bổ sung cho đủ 30 nhé.
const dataHocSinh = {
    "79039920": {
        hoTen: "PHẠM TIẾN DŨNG",
        ngaySinh: "02/01/2007",
        Scores: {
            Toán: 8.50,
            "Ngữ văn": 7.75,
            "Tin học": 8.25, // Thay cho Vật lí
            "Tiếng Anh": 7.5
        },
        ChuongTrinh: "(Chương trình 2018)"
    },
    "79039921": {
        hoTen: "PHẠM TIẾN DŨNG",
        ngaySinh: "02/01/2007",
        Scores: {
            Toán: 8.25,
            "Ngữ văn": 7.75,
            "Tin học": 8.0, // Thay cho Vật lí
            "Tiếng Anh": 7.0
        },
        ChuongTrinh: "(Chương trình 2018)"
    },
    "250003": {
        hoTen: "TRẦN VĂN C",
        ngaySinh: "20/11/2007",
        Scores: {
            Toán: 6.00,
            "Ngữ văn": 6.50,
            "Tin học": 8.25, // Thay cho Vật lí
            "Tiếng Anh": 7.50
        },
        ChuongTrinh: "(Chương trình 2018)"
    },
    // ... hãy thêm 27 học sinh khác vào đây theo đúng định dạng này
};

// Cập nhật đồng hồ giống format trong ảnh (giữ nguyên)
function updateClock() {
    const now = new Date();
    
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const year = now.getFullYear();
    
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    
    const timeString = `${month}/${day}/${year} ${hours}:${minutes}:${seconds} ${ampm} - Sở Giáo dục và Đào tạo Thành phố Hồ Chí Minh - 181`;
    
    document.getElementById("footerText").innerText = timeString;
}

// Chạy đồng hồ
updateClock();
setInterval(updateClock, 1000);

// Chức năng tra cứu
function traCuu() {
    const sbd = document.getElementById("sbdInput").value.trim();
    const resultArea = document.getElementById("resultAreaNew");
    const errorMsg = document.getElementById("errorMsg");

    // Xóa lỗi cũ và ẩn bảng kết quả
    errorMsg.innerText = "";
    resultArea.classList.add("hidden");
    
    if (sbd === "") {
        errorMsg.innerText = "Vui lòng nhập Số báo danh.";
        return;
    }

    const hocSinh = dataHocSinh[sbd];

    if (hocSinh) {
        // Điền dữ liệu Họ tên và Ngày sinh vào bảng
        document.getElementById("resHoTen").innerText = hocSinh.hoTen;
        document.getElementById("resNgaySinh").innerText = hocSinh.ngaySinh;

        // Tạo chuỗi điểm môn học giống ảnh, thay thế Vật lí bằng Tin học
        // Điểm được định dạng với 2 chữ số thập phân (toFixed(2))
        let scoreString = "";
        for (const [subject, score] of Object.entries(hocSinh.Scores)) {
            scoreString += `${subject}: ${score.toFixed(2)} `;
        }
        scoreString += hocSinh.ChuongTrinh;

        // Điền chuỗi điểm vào bảng
        document.getElementById("resKetQua").innerText = scoreString;
        
        // Hiện bảng kết quả
        resultArea.classList.remove("hidden");
    } else {
        errorMsg.innerText = "Không tìm thấy kết quả. Vui lòng kiểm tra lại Số báo danh.";
    }
}

// Bắt sự kiện nhấn Enter trên ô nhập liệu
document.getElementById("sbdInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        traCuu();
    }
});