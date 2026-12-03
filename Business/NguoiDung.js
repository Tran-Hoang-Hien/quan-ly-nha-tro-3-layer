const nhaTroDB = require('../DAL/NhaTroDB');

class NguoiDung {
    constructor(hoTen = "", soDienThoai = "", cccd = "") {
        this.hoTen = hoTen;
        this.soDienThoai = soDienThoai;
        this.cccd = cccd;
        this.nhaTroDB = nhaTroDB;
    }

    dangNhap() {
        return true;
    }

    capNhatThongTin(hoTen, soDienThoai) {
        this.hoTen = hoTen;
        this.soDienThoai = soDienThoai;
        return true;
    }

    doiMatKhau() {
        return true;
    }

    #lay_NguoiDung() {
        return this;
    }
}

module.exports = NguoiDung;