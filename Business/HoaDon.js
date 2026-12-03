const KhachThue = require('./KhachThue');
const nhaTroDB = require('../DAL/NhaTroDB');

class HoaDon {
    constructor(maHoaDon = "", thangNam = "", tienPhong = 0, tienDichVu = 0) {
        this.maHoaDon = maHoaDon;
        this.thangNam = thangNam;
        this.tienPhong = tienPhong;
        this.tienDichVu = tienDichVu;
        this.tongTien = this.tinhTongTien();
        this.trangThaiThanhToan = "Chưa thanh toán";
        this.khachThue = null;
        this.nhaTroDB = nhaTroDB;
    }

    tinhTongTien() {
        this.tongTien = this.tienPhong + this.tienDichVu;
        return this.tongTien;
    }

    capNhatTrangThaiThanhToan(trangThaiMoi, callback) {
        this.trangThaiThanhToan = trangThaiMoi;
        this.nhaTroDB.capNhatHoaDon(this.maHoaDon, trangThaiMoi, callback);
    }

    kiemTraQuaHan() {
        return this.trangThaiThanhToan === "Chưa thanh toán";
    }

    tinhSoTienConNo() {
        return this.trangThaiThanhToan === "Đã thanh toán" ? 0 : this.tongTien;
    }
}

module.exports = HoaDon;