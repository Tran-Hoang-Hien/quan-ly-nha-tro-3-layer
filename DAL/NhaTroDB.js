const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class NhaTroDB {
    constructor() {
        const dbPath = path.join(__dirname, 'nhatro.db');
        this.db = new sqlite3.Database(dbPath);
        this.khoiTaoCSDL();
    }

    khoiTaoCSDL() {
        this.db.serialize(() => {
            // Bảng KhachThue (Lưu thuộc tính hoTen, soDienThoai, cccd, maKhachThue)
            this.db.run(`
                CREATE TABLE IF NOT EXISTS KhachThue (
                    maKhachThue TEXT PRIMARY KEY,
                    hoTen TEXT,
                    soDienThoai TEXT,
                    cccd TEXT
                )
            `);

            // Bảng HoaDon (Lưu maHoaDon, thangNam, tienPhong, tienDichVu, tongTien, trangThaiThanhToan, maKhachThue)
            this.db.run(`
                CREATE TABLE IF NOT EXISTS HoaDon (
                    maHoaDon TEXT PRIMARY KEY,
                    thangNam TEXT,
                    tienPhong REAL,
                    tienDichVu REAL,
                    tongTien REAL,
                    trangThaiThanhToan TEXT,
                    maKhachThue TEXT,
                    FOREIGN KEY (maKhachThue) REFERENCES KhachThue(maKhachThue)
                )
            `);

            // Chèn dữ liệu mẫu chuẩn theo Hình 4.2
            this.db.run(`INSERT OR IGNORE INTO KhachThue VALUES ('KT001', 'Trần Văn A', '0901234567', '012345678901')`);
            this.db.run(`INSERT OR IGNORE INTO HoaDon VALUES ('HD202612_P101', '12/2026', 3500000, 550000, 4050000, 'Chưa thanh toán', 'KT001')`);
        });
    }

    // Phương thức +docKhachThue()
    docKhachThue(maKhachThue, callback) {
        const sql = "SELECT * FROM KhachThue WHERE maKhachThue = ?";
        this.db.get(sql, [maKhachThue], (err, row) => callback(err, row));
    }

    // Phương thức +docHoaDon()
    docHoaDon(maHoaDon, callback) {
        const sql = `
            SELECT H.maHoaDon, H.thangNam, H.tienPhong, H.tienDichVu, H.tongTien, H.trangThaiThanhToan,
                   K.maKhachThue, K.hoTen, K.soDienThoai, K.cccd
            FROM HoaDon H
            JOIN KhachThue K ON H.maKhachThue = K.maKhachThue
            WHERE H.maHoaDon = ?
        `;
        this.db.get(sql, [maHoaDon], (err, row) => callback(err, row));
    }

    // Phương thức +capNhatHoaDon()
    capNhatHoaDon(maHoaDon, trangThaiMoi, callback) {
        const sql = "UPDATE HoaDon SET trangThaiThanhToan = ? WHERE maHoaDon = ?";
        this.db.run(sql, [trangThaiMoi, maHoaDon], function(err) {
            callback(err, this.changes > 0);
        });
    }
}

module.exports = new NhaTroDB();