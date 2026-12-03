const express = require('express');
const path = require('path');
const HoaDon = require('./Business/HoaDon');
const KhachThue = require('./Business/KhachThue');
const nhaTroDB = require('./DAL/NhaTroDB');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Trang chủ
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'quanLyNhaTro.html'));
});

// Lấy thông tin hóa đơn
app.get('/api/hoadon/:maHoaDon', (req, res) => {
    const maHoaDon = req.params.maHoaDon;

    nhaTroDB.docHoaDon(maHoaDon, (err, row) => {
        if (err || !row) {
            res.json({ success: false, message: "Không tìm thấy hóa đơn" });
            return;
        }

        const khachThue = new KhachThue(row.maKhachThue, row.hoTen, row.soDienThoai, row.cccd);
        const hd = new HoaDon(row.maHoaDon, row.thangNam, row.tienPhong, row.tienDichVu);
        hd.tongTien = row.tongTien;
        hd.trangThaiThanhToan = row.trangThaiThanhToan;
        hd.khachThue = khachThue;

        res.json({
            success: true,
            data: {
                maHoaDon: hd.maHoaDon,
                thangNam: hd.thangNam,
                tienPhong: hd.tienPhong,
                tienDichVu: hd.tienDichVu,
                tongTien: hd.tongTien,
                trangThaiThanhToan: hd.trangThaiThanhToan,
                soTienConNo: hd.tinhSoTienConNo(),
                khachThue: khachThue
            }
        });
    });
});

// Xác nhận thanh toán hóa đơn
app.post('/api/hoadon/thanhtoan', (req, res) => {
    const maHoaDon = req.body.maHoaDon;

    nhaTroDB.docHoaDon(maHoaDon, (err, row) => {
        if (err || !row) {
            res.json({ success: false, message: "Hóa đơn không tồn tại" });
            return;
        }

        const khachThue = new KhachThue(row.maKhachThue, row.hoTen, row.soDienThoai, row.cccd);
        const hd = new HoaDon(row.maHoaDon, row.thangNam, row.tienPhong, row.tienDichVu);
        hd.tongTien = row.tongTien;
        hd.trangThaiThanhToan = row.trangThaiThanhToan;
        hd.khachThue = khachThue;

        khachThue.thanhToanHoaDon(maHoaDon, (errUpdate, thanhCong) => {
            if (errUpdate || !thanhCong) {
                res.json({ success: false, message: "Thanh toán thất bại" });
                return;
            }

            hd.trangThaiThanhToan = "Đã thanh toán";
            res.json({
                success: true,
                message: "Thanh toán hóa đơn thành công!",
                data: {
                    maHoaDon: hd.maHoaDon,
                    tongTien: hd.tongTien,
                    trangThaiThanhToan: hd.trangThaiThanhToan,
                    soTienConNo: hd.tinhSoTienConNo(),
                    khachThue: khachThue
                }
            });
        });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server đang chạy tại http://localhost:" + PORT);
});