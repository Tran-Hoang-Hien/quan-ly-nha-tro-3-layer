const NguoiDung = require('./NguoiDung');

class KhachThue extends NguoiDung {
    constructor(maKhachThue = "", hoTen = "", soDienThoai = "", cccd = "") {
        super(hoTen, soDienThoai, cccd);
        this.maKhachThue = maKhachThue;
    }

    traCuuHoaDon(maHoaDon, callback) {
        this.nhaTroDB.docHoaDon(maHoaDon, callback);
    }

    thanhToanHoaDon(maHoaDon, callback) {
        this.nhaTroDB.capNhatHoaDon(maHoaDon, "Đã thanh toán", callback);
    }
}

module.exports = KhachThue;