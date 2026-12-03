class QuanLyNhaTro_GD {
    constructor() {
        this.thanhToanHoaDonGD = null;
    }

    hienThi() {
        console.log("Màn hình QuanLyNhaTro_GD đã được hiển thị.");
    }

    moManHinhThanhToan(maHoaDon) {
        window.location.href = "thanhToanHoaDon.html?maHoaDon=" + maHoaDon;
    }

    dong() {
        alert("Đã thoát hệ thống!");
    }
}

class ThanhToanHoaDonGD {
    constructor(maHoaDonMacDinh = "HD202612_P101") {
        const urlParams = new URLSearchParams(window.location.search);
        this.maHoaDon = urlParams.get('maHoaDon') || maHoaDonMacDinh;
        this.hoaDon = null;
        this.khachThue = null;
    }

    hienThi() {
        this.hienThiThongTinHoaDon();
    }

    async hienThiThongTinHoaDon() {
        try {
            const res = await fetch("/api/hoadon/" + this.maHoaDon);
            const result = await res.json();

            if (!result.success) {
                this.thongBao(result.message);
                return;
            }

            const hdData = result.data;
            this.hoaDon = hdData;
            this.khachThue = hdData.khachThue;

            document.getElementById('maHoaDon').value = hdData.maHoaDon;
            if (this.khachThue) {
                document.getElementById('khachThue').value = this.khachThue.hoTen + " (SĐT: " + this.khachThue.soDienThoai + ")";
            }
            document.getElementById('tongTien').value = hdData.tongTien.toLocaleString('vi-VN') + " đ";
            document.getElementById('soTienConNo').value = hdData.soTienConNo.toLocaleString('vi-VN') + " đ";
            this.capNhatBadgeTrangThai(hdData.trangThaiThanhToan);
        } catch (err) {
            this.thongBao("Lỗi khi nạp thông tin hóa đơn!");
        }
    }

    async xacNhanThanhToan() {
        try {
            const res = await fetch('/api/hoadon/thanhtoan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ maHoaDon: this.maHoaDon })
            });
            const result = await res.json();

            if (!result.success) {
                this.thongBao(result.message);
                return;
            }

            this.capNhatBadgeTrangThai(result.data.trangThaiThanhToan);
            document.getElementById('soTienConNo').value = result.data.soTienConNo.toLocaleString('vi-VN') + " đ";
            this.thongBao(result.message);
        } catch (err) {
            this.thongBao("Lỗi khi xử lý thanh toán!");
        }
    }

    capNhatBadgeTrangThai(trangThai) {
        const badge = document.getElementById('trangThaiBadge');
        if (badge) {
            badge.innerText = trangThai;
            if (trangThai === "Đã thanh toán") {
                badge.className = "badge badge-paid";
            } else {
                badge.className = "badge badge-pending";
            }
        }
    }

    thongBao(msg) {
        alert(msg);
    }

    dong() {
        window.location.href = "quanLyNhaTro.html";
    }
}