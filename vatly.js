// =============================================================================
// CÔNG CỤ A00 - MÔ-ĐUN VẬT LÍ LỚP 10 (SGK KẾT NỐI TRI THỨC - 7 CHƯƠNG)
// Gồm: Gia sư Lý Offline Pro (16 dạng) + Đầy đủ công cụ Chương I -> Chương VII
// =============================================================================

(function () {
  // 1. Bổ sung CSS riêng cho khu vực Vật lí (tông tím đặc trưng, không đụng Toán)
  const style = document.createElement("style");
  style.textContent = `
    .ly-main-panel, .ly-sub-panel { display: none; }
    .ly-main-panel.hien, .ly-sub-panel.hien { display: block; }
    .ly-tab-btn {
      padding: 9px 5px; border: 1px solid #cbd5e1; background: #f8fafc;
      border-radius: 8px; cursor: pointer; font-weight: bold;
      font-size: 12.2px; color: #334155; transition: 0.15s;
    }
    .ly-tab-btn:hover { background: #ede9fe; }
    .ly-tab-btn.active { background: #7c3aed; color: #ffffff; border-color: #7c3aed; }
    .ly-tab-btn.ly-pro { border-color: #c4b5fd; background: #f5f3ff; color: #6d28d9; }
    .ly-tab-btn.ly-pro.active { background: linear-gradient(90deg, #7c3aed, #5b21b6); color: #ffffff; }
    .ly-sub-btn {
      padding: 8px 6px; border: 1px solid #ddd6fe; background: #f5f3ff;
      border-radius: 7px; cursor: pointer; font-weight: bold;
      font-size: 12.2px; color: #6d28d9;
    }
    .ly-sub-btn.active { background: #6d28d9; color: #ffffff; border-color: #6d28d9; }
    #screen-ly .hop-kq { border-left-color: #7c3aed; }
    #screen-ly .ket-luan { background: #f5f3ff; border-color: #ddd6fe; color: #4c1d95; }
    #screen-ly .badge-dang { background: #ede9fe; color: #5b21b6; }
    #screen-ly .nut-mau { border-color: #c4b5fd; background: #f5f3ff; color: #5b21b6; }
    #screen-ly .nut-mau:hover { background: #ede9fe; }
    #screen-ly details.huong-dan summary { color: #6d28d9; }
    @media (max-width: 440px) { .ly-tab-btn { font-size: 11.2px; padding: 8px 3px; } }
  `;
  document.head.appendChild(style);

  // 2. Nạp từ điển song ngữ VI / EN cho Vật lí
  if (typeof TU_DIEN !== "undefined") {
    Object.assign(TU_DIEN.vi, {
      tag_ly_ready: "Gia sư Pro + 7 Ch.",
      ly_header: "⚡ VẬT LÍ LỚP 10 (7 CHƯƠNG)",
      ly_t0: "🤖 Gia sư Pro", ly_t1: "Ch. I–II: Động học", ly_t2: "Ch. III: Động lực",
      ly_t3: "Ch. IV: Năng lượng", ly_t4: "Ch. V–VI: ĐL & Tròn", ly_t5: "Ch. VII: Rắn & Lỏng",
      ly_s0a: "Gia sư (16 dạng)", ly_s0b: "Đổi đơn vị SI",
      ly_s1a: "BĐĐ & Rơi tự do", ly_s1b: "Ném ngang / xiên", ly_s1c: "Tổng hợp v & d", ly_s1d: "Sai số đo (Bài 3)",
      ly_s2a: "Lực & ĐL 2 Newton", ly_s2b: "Ma sát (Ngang/Dốc)", ly_s2c: "Moment & Đòn bẩy",
      ly_s3a: "Công, CS & Hiệu suất", ly_s3b: "Động/Thế/Cơ năng",
      ly_s4a: "Động lượng & Va chạm", ly_s4b: "Tròn đều & F hướng tâm",
      ly_s5a: "Lò xo (ĐL Hooke)", ly_s5b: "KLR & Áp suất lỏng",
      ly_gs_title: "🤖 Gia sư Vật Lí 10 Offline Pro (16 dạng bài)",
      ly_gs_hint: "Dán đề bài Vật lí 10 vào ô dưới (tự đổi km/h, g, cm, tấn, phút sang hệ SI) hoặc bấm đề mẫu:"
    });
    Object.assign(TU_DIEN.en, {
      tag_ly_ready: "Tutor Pro + 7 Ch.",
      ly_header: "⚡ GRADE 10 PHYSICS (7 CH.)",
      ly_t0: "🤖 Tutor Pro", ly_t1: "Ch. I–II: Kinematics", ly_t2: "Ch. III: Dynamics",
      ly_t3: "Ch. IV: Energy", ly_t4: "Ch. V–VI: Mom & Circ", ly_t5: "Ch. VII: Solid/Fluid",
      ly_s0a: "Tutor (16 types)", ly_s0b: "SI Unit Converter",
      ly_s1a: "Motion & Free Fall", ly_s1b: "Projectile Motion", ly_s1c: "Relative Velocity", ly_s1d: "Lab Errors (Ch. I)",
      ly_s2a: "Forces & Newton 2", ly_s2b: "Friction & Incline", ly_s2c: "Torque & Lever",
      ly_s3a: "Work, Power & Eff.", ly_s3b: "KE, PE & Mech. Energy",
      ly_s4a: "Momentum & Collision", ly_s4b: "Circular Motion",
      ly_s5a: "Hooke's Law (Spring)", ly_s5b: "Density & Fluid Press.",
      ly_gs_title: "🤖 Offline Grade 10 Physics Tutor Pro (16 Types)",
      ly_gs_hint: "Paste a Vietnamese Physics 10 problem (auto-converts SI units) or tap a sample:"
    });
  }

  // 3. Cập nhật nhãn ô Vật lí trên màn hình chính (từ "Sắp ra mắt" -> "Gia sư Pro + 7 Ch.")
  const lyCardTag = document.querySelector(".card-ly .subject-tag");
  if (lyCardTag) {
    lyCardTag.setAttribute("data-i18n", "tag_ly_ready");
    lyCardTag.textContent = "Gia sư Pro + 7 Ch.";
  }

  // 4. Dựng trọn bộ giao diện vào #screen-ly
  const screenLy = document.getElementById("screen-ly");
  if (!screenLy) return;

  screenLy.innerHTML = `
    <div class="subject-header">
      <button class="btn-back" onclick="veTrangChu()" data-i18n="btn_back">← Quay lại</button>
      <h2 class="subject-heading" data-i18n="ly_header" style="color:#5b21b6;">⚡ VẬT LÍ LỚP 10 (7 CHƯƠNG)</h2>
    </div>

    <div class="main-menu">
      <button class="ly-tab-btn ly-pro active" onclick="ly_chuyenTab('ly-tab0', this)" data-i18n="ly_t0">🤖 Gia sư Pro</button>
      <button class="ly-tab-btn" onclick="ly_chuyenTab('ly-tab1', this)" data-i18n="ly_t1">Ch. I–II: Động học</button>
      <button class="ly-tab-btn" onclick="ly_chuyenTab('ly-tab2', this)" data-i18n="ly_t2">Ch. III: Động lực</button>
      <button class="ly-tab-btn" onclick="ly_chuyenTab('ly-tab3', this)" data-i18n="ly_t3">Ch. IV: Năng lượng</button>
      <button class="ly-tab-btn" onclick="ly_chuyenTab('ly-tab4', this)" data-i18n="ly_t4">Ch. V–VI: ĐL & Tròn</button>
      <button class="ly-tab-btn" onclick="ly_chuyenTab('ly-tab5', this)" data-i18n="ly_t5">Ch. VII: Rắn & Lỏng</button>
    </div>

    <!-- ==================== TAB 0: GIA SƯ LÝ PRO + ĐỔI ĐƠN VỊ SI ==================== -->
    <div id="ly-tab0" class="ly-main-panel hien">
      <div class="sub-menu">
        <button class="ly-sub-btn active" onclick="ly_chuyenCon('ly-s0a', this)" data-i18n="ly_s0a">Gia sư (16 dạng)</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s0b', this)" data-i18n="ly_s0b">Đổi đơn vị SI</button>
      </div>

      <div id="ly-s0a" class="ly-sub-panel hien">
        <h3 data-i18n="ly_gs_title">🤖 Gia sư Vật Lí 10 Offline Pro (16 dạng bài)</h3>
        <div class="ghi-chu" data-i18n="ly_gs_hint">Dán đề bài Vật lí 10 vào ô dưới (tự đổi km/h, g, cm, tấn, phút sang hệ SI) hoặc bấm đề mẫu:</div>
        <div class="mau-de-wrap">
          <button class="nut-mau" onclick="ly_napMau('bdd')">Xe hãm phanh</button>
          <button class="nut-mau" onclick="ly_napMau('roitudo')">Rơi tự do (giây cuối)</button>
          <button class="nut-mau" onclick="ly_napMau('nemngang')">Ném ngang (máy bay)</button>
          <button class="nut-mau" onclick="ly_napMau('nemxien')">Ném xiên (nhảy xa)</button>
          <button class="nut-mau" onclick="ly_napMau('congv')">Cộng vận tốc ca nô</button>
          <button class="nut-mau" onclick="ly_napMau('masatngang')">Đẩy thùng có ma sát</button>
          <button class="nut-mau" onclick="ly_napMau('docnghieng')">Trượt dốc nghiêng</button>
          <button class="nut-mau" onclick="ly_napMau('bapbenh')">Moment bập bênh</button>
          <button class="nut-mau" onclick="ly_napMau('congsuat')">Công & Công suất</button>
          <button class="nut-mau" onclick="ly_napMau('conang')">Bảo toàn cơ năng</button>
          <button class="nut-mau" onclick="ly_napMau('vacham')">Va chạm mềm</button>
          <button class="nut-mau" onclick="ly_napMau('trondeu')">Chuyển động tròn</button>
          <button class="nut-mau" onclick="ly_napMau('loxo')">Lò xo (Hooke)</button>
          <button class="nut-mau" onclick="ly_napMau('apsuat')">Áp suất chất lỏng</button>
        </div>
        <textarea id="ly_debai" rows="4" placeholder="VD: Một người thả một hòn bi từ trên cao xuống đất và đo được thời gian rơi là 3,1 s. Lấy g = 9,8 m/s². Tính độ cao, vận tốc chạm đất và quãng đường rơi trong 0,5 s cuối..."></textarea>
        <div class="hang-2" style="margin-top:8px;">
          <button class="nut-tinh" style="margin-top:0; flex:3;" onclick="ly_giaiBaiDo()" data-i18n="btn_word">Phân tích & Giải từng bước</button>
          <button class="btn-mini" style="flex:1; padding:10px;" onclick="document.getElementById('ly_debai').value=''; document.getElementById('ly_gs_kq').innerHTML=TU_DIEN[ngonNgu].res_wait;">Xóa đề</button>
        </div>
        <div id="ly_gs_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>

        <details class="huong-dan">
          <summary>📚 Xem 16 dạng bài Gia sư Vật Lí 10 giải được (Offline)</summary>
          <ul>
            <li><strong>1. Tốc độ & Cộng vận tốc:</strong> Xe/tàu/ca nô xuôi dòng, ngược dòng, qua sông vuông góc, máy bay gặp gió.</li>
            <li><strong>2. Chuyển động thẳng BĐĐ:</strong> Tăng tốc, hãm phanh dừng lại, tính a, t, v, s.</li>
            <li><strong>3. Sự rơi tự do:</strong> Tính độ cao h, thời gian t, vận tốc chạm đất & quãng đường trong Δt giây cuối.</li>
            <li><strong>4. Ném ngang:</strong> Máy bay thả hàng, ném vật từ độ cao H → thời gian rơi, tầm xa L, vận tốc chạm đất.</li>
            <li><strong>5. Ném xiên:</strong> Nhảy xa, bắn bi góc α → tầm cao H, thời gian lên/bay, tầm xa L.</li>
            <li><strong>6. ĐL 2 Newton & Ma sát ngang:</strong> Đẩy/kéo vật có hệ số ma sát μ, hãm phanh tìm μ.</li>
            <li><strong>7. Trượt trên mặt phẳng nghiêng:</strong> Góc nghiêng α, ma sát μ, chiều dài dốc L → gia tốc a & thời gian t.</li>
            <li><strong>8. Lực đẩy Archimedes:</strong> Tính F_A = ρ·g·V khi biết khối lượng riêng & thể tích.</li>
            <li><strong>9. Moment lực & Cân bằng bập bênh:</strong> M = F·d và P₁·d₁ = P₂·d₂.</li>
            <li><strong>10. Công cơ học & Nâng vật:</strong> A = F·s·cos α hoặc nâng khối lượng m lên cao h (A = mgh).</li>
            <li><strong>11. Công suất:</strong> P = A/t = F·v (kéo nước giếng, thang máy, động cơ).</li>
            <li><strong>12. Động năng, Thế năng & Bảo toàn cơ năng:</strong> Tính W_đ, W_t, W, vận tốc chạm đất & độ cao cực đại.</li>
            <li><strong>13. Hiệu suất:</strong> H = (A_ci / A_tp)·100% hoặc (P_ci / P_tp)·100%.</li>
            <li><strong>14. Động lượng & Va chạm mềm:</strong> p = mv, xung lượng F·Δt, va chạm dính nhau tìm v chung.</li>
            <li><strong>15. Chuyển động tròn đều:</strong> Bán kính r, chu kì T / tần số f / tốc độ v → ω, a_ht, F_ht.</li>
            <li><strong>16. Lò xo (Hooke) & Áp suất chất lỏng:</strong> F_đh = k·|Δl| và p = p₀ + ρ·g·h.</li>
          </ul>
        </details>
      </div>

      <div id="ly-s0b" class="ly-sub-panel">
        <h3>Đổi đơn vị Vật Lí hệ SI nhanh</h3>
        <label>Chọn nhóm đại lượng:</label>
        <select id="ly_dv_loai">
          <option value="v">Vận tốc: km/h ↔ m/s</option>
          <option value="m">Khối lượng: g / tấn → kg</option>
          <option value="l">Độ dài: cm / mm / km → m</option>
          <option value="p">Công suất: kW / MW / HP → W</option>
          <option value="pa">Áp suất: atm / bar / kPa → Pa</option>
          <option value="rad">Góc: độ (°) ↔ radian (rad)</option>
        </select>
        <label>Nhập giá trị cần đổi:</label>
        <input type="number" step="any" id="ly_dv_val" placeholder="VD: 36 hoặc 180">
        <button class="nut-tinh" onclick="ly_doiDonVi()">Quy đổi ngay</button>
        <div id="ly_dv_kq" class="hop-kq" data-i18n="res_wait">Kết quả quy đổi sẽ hiện ở đây...</div>
      </div>
    </div>

    <!-- ==================== TAB 1: CHƯƠNG I & II (ĐỘNG HỌC & SAI SỐ) ==================== -->
    <div id="ly-tab1" class="ly-main-panel">
      <div class="sub-menu">
        <button class="ly-sub-btn active" onclick="ly_chuyenCon('ly-s1a', this)" data-i18n="ly_s1a">BĐĐ & Rơi tự do</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s1b', this)" data-i18n="ly_s1b">Ném ngang / xiên</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s1c', this)" data-i18n="ly_s1c">Tổng hợp v & d</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s1d', this)" data-i18n="ly_s1d">Sai số đo (Bài 3)</button>
      </div>

      <!-- 1.1 BĐĐ & RƠI TỰ DO -->
      <div id="ly-s1a" class="ly-sub-panel hien">
        <h3>Chuyển động thẳng biến đổi đều & Sự rơi tự do</h3>
        <label>Chọn dạng bài:</label>
        <select id="ly_bdd_mode" onchange="document.getElementById('ly_box_bdd').classList.toggle('an', this.value!=='bdd'); document.getElementById('ly_box_roi').classList.toggle('an', this.value!=='roi');">
          <option value="bdd">Chuyển động thẳng biến đổi đều (Nhập 3 trong 5 ô)</option>
          <option value="roi">Sự rơi tự do (Bài 10 — có tính quãng đường Δt giây cuối)</option>
        </select>

        <div id="ly_box_bdd">
          <div class="ghi-chu">Để trống đúng 2 ô chưa biết (đơn vị vận tốc chọn bên dưới):</div>
          <div class="hang-2">
            <div><label>v₀ (ban đầu):</label><input type="number" step="any" id="ly_v0" placeholder="VD: 10"></div>
            <div><label>v_t (lúc sau):</label><input type="number" step="any" id="ly_vt" placeholder="VD: 0"></div>
          </div>
          <label>Đơn vị của v₀, v_t:</label>
          <select id="ly_v_unit"><option value="ms">m/s (chuẩn SI)</option><option value="kmh">km/h (tự đổi sang m/s)</option></select>
          <div class="hang-3">
            <div><label>Gia tốc a (m/s²):</label><input type="number" step="any" id="ly_a" placeholder="VD: -2.5"></div>
            <div><label>Thời gian t (s):</label><input type="number" step="any" id="ly_t" placeholder="VD: 4"></div>
            <div><label>Quãng đường d (m):</label><input type="number" step="any" id="ly_d" placeholder="VD: 20"></div>
          </div>
        </div>

        <div id="ly_box_roi" class="an">
          <label>Chọn dữ kiện đã biết:</label>
          <select id="ly_roi_kieu">
            <option value="t">Biết thời gian rơi t (s)</option>
            <option value="h">Biết độ cao thả rơi h (m)</option>
            <option value="v">Biết vận tốc chạm đất v (m/s)</option>
          </select>
          <div class="hang-2">
            <div><label>Giá trị đã biết:</label><input type="number" step="any" id="ly_roi_val" placeholder="VD: 3.1"></div>
            <div><label>Gia tốc g (m/s²):</label><input type="number" step="any" id="ly_roi_g" value="9.8"></div>
          </div>
          <label>Tính thêm quãng đường trong Δt giây cuối (s) <span style="font-weight:normal;color:#64748b;">(tùy chọn)</span>:</label>
          <input type="number" step="any" id="ly_roi_cuoi" placeholder="VD: 0.5 hoặc 1">
        </div>

        <button class="nut-tinh" onclick="ly_tinhBDD()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_bdd_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <!-- 1.2 NÉM NGANG & NÉM XIÊN -->
      <div id="ly-s1b" class="ly-sub-panel">
        <h3>Chuyển động Ném ngang & Ném xiên (Bài 12)</h3>
        <label>Chọn loại ném:</label>
        <select id="ly_nem_mode" onchange="document.getElementById('ly_nem_ngang').classList.toggle('an', this.value!=='ngang'); document.getElementById('ly_nem_xien').classList.toggle('an', this.value!=='xien');">
          <option value="ngang">Chuyển động ném ngang (từ độ cao H)</option>
          <option value="xien">Chuyển động ném xiên (từ mặt đất, góc α)</option>
        </select>
        <div class="hang-2">
          <div><label>Vận tốc ban đầu v₀ (m/s):</label><input type="number" step="any" id="ly_nem_v0" placeholder="VD: 12"></div>
          <div><label>Gia tốc g (m/s²):</label><input type="number" step="any" id="ly_nem_g" value="9.8"></div>
        </div>
        <div id="ly_nem_ngang">
          <label>Độ cao ném H (m):</label><input type="number" step="any" id="ly_nem_h" placeholder="VD: 40">
        </div>
        <div id="ly_nem_xien" class="an">
          <label>Góc ném α so với phương ngang (độ):</label><input type="number" step="any" id="ly_nem_goc" placeholder="VD: 30 hoặc 45">
        </div>
        <button class="nut-tinh" onclick="ly_tinhNem()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_nem_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <!-- 1.3 TỔNG HỢP VẬN TỐC -->
      <div id="ly-s1c" class="ly-sub-panel">
        <h3>Tổng hợp vận tốc v⃗₁₃ = v⃗₁₂ + v⃗₂₃ (Bài 5)</h3>
        <div class="hang-2">
          <div><label>v₁₂ (vật so với hệ động):</label><input type="number" step="any" id="ly_v12" placeholder="VD: 5"></div>
          <div><label>v₂₃ (hệ động so với đất):</label><input type="number" step="any" id="ly_v23" placeholder="VD: 5"></div>
        </div>
        <label>Hướng giữa hai vận tốc:</label>
        <select id="ly_vh_dir" onchange="document.getElementById('ly_vh_goc_box').classList.toggle('an', this.value!=='goc');">
          <option value="cung">Cùng chiều (xuôi dòng / đi về đầu tàu)</option>
          <option value="nguoc">Ngược chiều (ngược dòng / đi về cuối tàu)</option>
          <option value="vuong">Vuông góc (ca nô qua sông / gió thổi ngang)</option>
          <option value="goc">Hợp nhau góc α bất kì (độ)</option>
        </select>
        <div id="ly_vh_goc_box" class="an"><label>Góc α (độ):</label><input type="number" step="any" id="ly_vh_goc" placeholder="VD: 60"></div>
        <button class="nut-tinh" onclick="ly_tinhCongV()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_vh_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <!-- 1.4 SAI SỐ PHÉP ĐO THỰC HÀNH -->
      <div id="ly-s1d" class="ly-sub-panel">
        <h3>Thực hành tính Sai số phép đo (Bài 3 – Chương I)</h3>
        <label>Chọn loại phép đo:</label>
        <select id="ly_ss_mode" onchange="document.getElementById('ly_ss_tt').classList.toggle('an', this.value!=='tt'); document.getElementById('ly_ss_gt').classList.toggle('an', this.value!=='gt');">
          <option value="tt">Phép đo trực tiếp (nhiều lần đo + sai số dụng cụ)</option>
          <option value="gt">Phép đo gián tiếp tốc độ v = s / t</option>
        </select>
        <div id="ly_ss_tt">
          <label>Nhập giá trị các lần đo (cách nhau dấu phẩy/cách):</label>
          <textarea id="ly_ss_vals" rows="2" placeholder="VD: 0.55, 0.56, 0.54, 0.55, 0.57"></textarea>
          <label>Sai số dụng cụ ΔA_dc (thường = ½ ĐCNN):</label>
          <input type="number" step="any" id="ly_ss_dc" value="0.005" placeholder="VD: 0.005">
        </div>
        <div id="ly_ss_gt" class="an">
          <div class="hang-2">
            <div><label>s̄ (quãng đường TB):</label><input type="number" step="any" id="ly_gt_s" placeholder="VD: 0.5"></div>
            <div><label>Δs (sai số s):</label><input type="number" step="any" id="ly_gt_ds" placeholder="VD: 0.001"></div>
          </div>
          <div class="hang-2">
            <div><label>t̄ (thời gian TB):</label><input type="number" step="any" id="ly_gt_t" placeholder="VD: 0.65"></div>
            <div><label>Δt (sai số t):</label><input type="number" step="any" id="ly_gt_dt" placeholder="VD: 0.01"></div>
          </div>
        </div>
        <button class="nut-tinh" onclick="ly_tinhSaiSo()" data-i18n="btn_calc">Tính sai số & Ghi kết quả đo</button>
        <div id="ly_ss_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>
    </div>

    <!-- ==================== TAB 2: CHƯƠNG III (ĐỘNG LỰC HỌC) ==================== -->
    <div id="ly-tab2" class="ly-main-panel">
      <div class="sub-menu cols-3">
        <button class="ly-sub-btn active" onclick="ly_chuyenCon('ly-s2a', this)" data-i18n="ly_s2a">Lực & ĐL 2 Newton</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s2b', this)" data-i18n="ly_s2b">Ma sát (Ngang/Dốc)</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s2c', this)" data-i18n="ly_s2c">Moment & Đòn bẩy</button>
      </div>

      <!-- 2.1 LỰC, ĐL 2 NEWTON, ARCHIMEDES -->
      <div id="ly-s2a" class="ly-sub-panel hien">
        <h3>Tổng hợp lực, Định luật 2 Newton & Lực đẩy Archimedes</h3>
        <label>Chọn công cụ:</label>
        <select id="ly_f_mode" onchange="document.getElementById('ly_f_hl').classList.toggle('an', this.value!=='hl'); document.getElementById('ly_f_fa').classList.toggle('an', this.value!=='fa');">
          <option value="hl">Tổng hợp 2 lực F₁, F₂ & Định luật 2 Newton (a = F/m)</option>
          <option value="fa">Lực đẩy Archimedes (F_A = ρ·g·V) & Trọng lượng P = mg</option>
        </select>
        <div id="ly_f_hl">
          <div class="hang-3">
            <div><label>F₁ (N):</label><input type="number" step="any" id="ly_f1" placeholder="VD: 6"></div>
            <div><label>F₂ (N):</label><input type="number" step="any" id="ly_f2" placeholder="VD: 8"></div>
            <div><label>Góc α (°):</label><input type="number" step="any" id="ly_fgoc" value="90"></div>
          </div>
          <label>Khối lượng vật m (kg) <span style="font-weight:normal;color:#64748b;">(nhập để tính gia tốc a)</span>:</label>
          <input type="number" step="any" id="ly_fm" placeholder="VD: 2">
        </div>
        <div id="ly_f_fa" class="an">
          <div class="hang-3">
            <div><label>KLR chất lỏng ρ (kg/m³):</label><input type="number" step="any" id="ly_fa_rho" value="1000"></div>
            <div><label>Thể tích chìm V (m³):</label><input type="number" step="any" id="ly_fa_v" placeholder="VD: 0.02"></div>
            <div><label>g (m/s²):</label><input type="number" step="any" id="ly_fa_g" value="9.8"></div>
          </div>
          <label>Khối lượng vật m (kg) <span style="font-weight:normal;color:#64748b;">(tùy chọn để so sánh nổi/chìm)</span>:</label>
          <input type="number" step="any" id="ly_fa_m" placeholder="VD: 15">
        </div>
        <button class="nut-tinh" onclick="ly_tinhLuc()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_f_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <!-- 2.2 MA SÁT TRÊN MẶT NGANG & MẶT PHẲNG NGHIÊNG -->
      <div id="ly-s2b" class="ly-sub-panel">
        <h3>Bài toán Động lực học có Ma sát (Bài 18 & Bài 20)</h3>
        <label>Chọn tình huống:</label>
        <select id="ly_ms_mode" onchange="document.getElementById('ly_ms_ngang').classList.toggle('an', this.value!=='ngang'); document.getElementById('ly_ms_doc').classList.toggle('an', this.value!=='doc');">
          <option value="ngang">Kéo / Đẩy vật trên mặt phẳng ngang (có góc kéo β)</option>
          <option value="doc">Vật trượt xuống mặt phẳng nghiêng góc α</option>
        </select>
        <div class="hang-3">
          <div><label>Khối lượng m (kg):</label><input type="number" step="any" id="ly_ms_m" placeholder="VD: 50"></div>
          <div><label>Hệ số ma sát μ:</label><input type="number" step="any" id="ly_ms_mu" placeholder="VD: 0.25"></div>
          <div><label>g (m/s²):</label><input type="number" step="any" id="ly_ms_g" value="9.8"></div>
        </div>
        <div id="ly_ms_ngang">
          <div class="hang-2">
            <div><label>Lực kéo/đẩy F (N) (để trống nếu muốn tìm F trượt đều):</label><input type="number" step="any" id="ly_ms_f" placeholder="VD: 180"></div>
            <div><label>Góc kéo chếch lên β (°):</label><input type="number" step="any" id="ly_ms_beta" value="0"></div>
          </div>
        </div>
        <div id="ly_ms_doc" class="an">
          <div class="hang-2">
            <div><label>Góc nghiêng dốc α (°):</label><input type="number" step="any" id="ly_ms_alpha" placeholder="VD: 30"></div>
            <div><label>Chiều dài dốc L (m) (tùy chọn):</label><input type="number" step="any" id="ly_ms_l" placeholder="VD: 2"></div>
          </div>
        </div>
        <button class="nut-tinh" onclick="ly_tinhMaSat()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_ms_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <!-- 2.3 MOMENT LỰC & QUY TẮC CÂN BẰNG -->
      <div id="ly-s2c" class="ly-sub-panel">
        <h3>Moment lực, Ngẫu lực & Cân bằng vật rắn (Bài 21)</h3>
        <label>Chọn dạng bài:</label>
        <select id="ly_m_mode" onchange="document.getElementById('ly_m_don').classList.toggle('an', this.value!=='don'); document.getElementById('ly_m_cb').classList.toggle('an', this.value!=='cb');">
          <option value="don">Tính Moment lực / Moment ngẫu lực (M = F · d)</option>
          <option value="cb">Quy tắc cân bằng đòn bẩy / bập bênh (F₁·d₁ = F₂·d₂)</option>
        </select>
        <div id="ly_m_don">
          <div class="hang-2">
            <div><label>Độ lớn lực F (N):</label><input type="number" step="any" id="ly_m_f" placeholder="VD: 4"></div>
            <div><label>Cánh tay đòn d (m):</label><input type="number" step="any" id="ly_m_d" placeholder="VD: 0.5"></div>
          </div>
        </div>
        <div id="ly_m_cb" class="an">
          <div class="ghi-chu">Nhập 3 trong 4 ô, để trống ô cần tìm:</div>
          <div class="hang-2">
            <div><label>Lực F₁ (N):</label><input type="number" step="any" id="ly_cb_f1" placeholder="VD: 200"></div>
            <div><label>Cánh tay đòn d₁ (m):</label><input type="number" step="any" id="ly_cb_d1" placeholder="Để trống nếu cần tìm"></div>
          </div>
          <div class="hang-2">
            <div><label>Lực F₂ (N):</label><input type="number" step="any" id="ly_cb_f2" placeholder="VD: 300"></div>
            <div><label>Cánh tay đòn d₂ (m):</label><input type="number" step="any" id="ly_cb_d2" placeholder="VD: 1"></div>
          </div>
        </div>
        <button class="nut-tinh" onclick="ly_tinhMoment()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_m_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>
    </div>

    <!-- ==================== TAB 3: CHƯƠNG IV (NĂNG LƯỢNG, CÔNG, CÔNG SUẤT) ==================== -->
    <div id="ly-tab3" class="ly-main-panel">
      <div class="sub-menu">
        <button class="ly-sub-btn active" onclick="ly_chuyenCon('ly-s3a', this)" data-i18n="ly_s3a">Công, CS & Hiệu suất</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s3b', this)" data-i18n="ly_s3b">Động/Thế/Cơ năng</button>
      </div>

      <div id="ly-s3a" class="ly-sub-panel hien">
        <h3>Công cơ học, Công suất & Hiệu suất (Bài 23, 24, 27)</h3>
        <label>Chọn phép tính:</label>
        <select id="ly_c_mode" onchange="document.getElementById('ly_c_cong').classList.toggle('an', this.value!=='cong'); document.getElementById('ly_c_hs').classList.toggle('an', this.value!=='hs');">
          <option value="cong">Tính Công (A = F·d·cos α) & Công suất (P = A/t)</option>
          <option value="hs">Tính Hiệu suất H = (Có ích / Toàn phần) × 100%</option>
        </select>
        <div id="ly_c_cong">
          <div class="hang-2">
            <div><label>Lực F (N):</label><input type="number" step="any" id="ly_c_f" placeholder="VD: 150"></div>
            <div><label>Độ dịch chuyển d (m):</label><input type="number" step="any" id="ly_c_d" placeholder="VD: 29"></div>
          </div>
          <div class="hang-2">
            <div><label>Góc α giữa F⃗ và d⃗ (°):</label><input type="number" step="any" id="ly_c_goc" value="0"></div>
            <div><label>Thời gian t (s) (tùy chọn):</label><input type="number" step="any" id="ly_c_t" placeholder="VD: 10"></div>
          </div>
        </div>
        <div id="ly_c_hs" class="an">
          <div class="hang-2">
            <div><label>Năng lượng / Công có ích:</label><input type="number" step="any" id="ly_hs_ci" placeholder="VD: 750"></div>
            <div><label>Năng lượng / Công toàn phần:</label><input type="number" step="any" id="ly_hs_tp" placeholder="VD: 1000"></div>
          </div>
        </div>
        <button class="nut-tinh" onclick="ly_tinhCong()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_c_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <div id="ly-s3b" class="ly-sub-panel">
        <h3>Động năng, Thế năng & Bảo toàn Cơ năng (Bài 25–26)</h3>
        <div class="hang-2">
          <div><label>Khối lượng m (kg):</label><input type="number" step="any" id="ly_e_m" placeholder="VD: 2"></div>
          <div><label>g (m/s²):</label><input type="number" step="any" id="ly_e_g" value="9.8"></div>
        </div>
        <div class="hang-2">
          <div><label>Vận tốc tại vị trí 1 — v₁ (m/s):</label><input type="number" step="any" id="ly_e_v1" value="0"></div>
          <div><label>Độ cao tại vị trí 1 — h₁ (m):</label><input type="number" step="any" id="ly_e_h1" placeholder="VD: 20"></div>
        </div>
        <label>Tìm vận tốc v₂ tại độ cao mới h₂ (m) <span style="font-weight:normal;color:#64748b;">(tùy chọn, bảo toàn cơ năng)</span>:</label>
        <input type="number" step="any" id="ly_e_h2" placeholder="VD: 5 (để trống nếu chỉ tính tại vị trí 1)">
        <button class="nut-tinh" onclick="ly_tinhCoNang()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_e_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>
    </div>

    <!-- ==================== TAB 4: CHƯƠNG V & VI (ĐỘNG LƯỢNG & TRÒN ĐỀU) ==================== -->
    <div id="ly-tab4" class="ly-main-panel">
      <div class="sub-menu">
        <button class="ly-sub-btn active" onclick="ly_chuyenCon('ly-s4a', this)" data-i18n="ly_s4a">Động lượng & Va chạm</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s4b', this)" data-i18n="ly_s4b">Tròn đều & F hướng tâm</button>
      </div>

      <div id="ly-s4a" class="ly-sub-panel hien">
        <h3>Động lượng, Xung lượng & Va chạm mềm (Bài 28–29)</h3>
        <label>Chọn dạng bài:</label>
        <select id="ly_p_mode" onchange="document.getElementById('ly_p_vc').classList.toggle('an', this.value!=='vc'); document.getElementById('ly_p_xl').classList.toggle('an', this.value!=='xl');">
          <option value="vc">Va chạm mềm 2 vật (m₁v₁ + m₂v₂ = (m₁+m₂)v)</option>
          <option value="xl">Động lượng & Xung lượng của lực (F·Δt = m(v₂ − v₁))</option>
        </select>
        <div id="ly_p_vc">
          <div class="ghi-chu">Lưu ý dấu: vận tốc đi ngược chiều dương thì nhập số âm (VD: -3).</div>
          <div class="hang-2">
            <div><label>m₁ (kg):</label><input type="number" step="any" id="ly_vc_m1" placeholder="VD: 2"></div>
            <div><label>v₁ (m/s):</label><input type="number" step="any" id="ly_vc_v1" placeholder="VD: 6"></div>
          </div>
          <div class="hang-2">
            <div><label>m₂ (kg):</label><input type="number" step="any" id="ly_vc_m2" placeholder="VD: 4"></div>
            <div><label>v₂ (m/s):</label><input type="number" step="any" id="ly_vc_v2" value="0"></div>
          </div>
        </div>
        <div id="ly_p_xl" class="an">
          <div class="hang-2">
            <div><label>Khối lượng m (kg):</label><input type="number" step="any" id="ly_xl_m" placeholder="VD: 0.5"></div>
            <div><label>Thời gian tác dụng Δt (s):</label><input type="number" step="any" id="ly_xl_dt" placeholder="VD: 0.02"></div>
          </div>
          <div class="hang-2">
            <div><label>v₁ ban đầu (m/s):</label><input type="number" step="any" id="ly_xl_v1" value="0"></div>
            <div><label>v₂ lúc sau (m/s):</label><input type="number" step="any" id="ly_xl_v2" placeholder="VD: 10"></div>
          </div>
        </div>
        <button class="nut-tinh" onclick="ly_tinhDongLuong()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_p_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <div id="ly-s4b" class="ly-sub-panel">
        <h3>Chuyển động tròn đều & Lực hướng tâm (Bài 31–32)</h3>
        <div class="hang-2">
          <div><label>Bán kính quỹ đạo r (m):</label><input type="number" step="any" id="ly_tr_r" placeholder="VD: 0.5"></div>
          <div><label>Khối lượng m (kg) (tùy chọn):</label><input type="number" step="any" id="ly_tr_m" placeholder="VD: 2"></div>
        </div>
        <label>Chọn đại lượng đã biết và nhập giá trị:</label>
        <div class="hang-2">
          <select id="ly_tr_kieu">
            <option value="v">Tốc độ v (m/s)</option>
            <option value="w">Tốc độ góc ω (rad/s)</option>
            <option value="T">Chu kì T (s)</option>
            <option value="f">Tần số f (Hz / vòng/s)</option>
          </select>
          <input type="number" step="any" id="ly_tr_val" placeholder="VD: 4">
        </div>
        <button class="nut-tinh" onclick="ly_tinhTron()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_tr_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>
    </div>

    <!-- ==================== TAB 5: CHƯƠNG VII (BIẾN DẠNG RẮN & ÁP SUẤT LỎNG) ==================== -->
    <div id="ly-tab5" class="ly-main-panel">
      <div class="sub-menu">
        <button class="ly-sub-btn active" onclick="ly_chuyenCon('ly-s5a', this)" data-i18n="ly_s5a">Lò xo (ĐL Hooke)</button>
        <button class="ly-sub-btn" onclick="ly_chuyenCon('ly-s5b', this)" data-i18n="ly_s5b">KLR & Áp suất lỏng</button>
      </div>

      <div id="ly-s5a" class="ly-sub-panel hien">
        <h3>Biến dạng đàn hồi lò xo — Định luật Hooke (Bài 33)</h3>
        <div class="ghi-chu">Công thức: F_đh = k · |Δl| = k · |l − l₀|. Khi treo vật cân bằng: k·|Δl| = m·g.</div>
        <label>Chọn đại lượng cần tìm:</label>
        <select id="ly_lx_mode">
          <option value="F">Tìm lực đàn hồi F_đh (biết k và Δl)</option>
          <option value="k">Tìm độ cứng k (biết F hoặc m và Δl)</option>
          <option value="dl">Tìm độ biến dạng Δl (biết k và F hoặc m)</option>
        </select>
        <div class="hang-2">
          <div><label>Độ cứng k (N/m):</label><input type="number" step="any" id="ly_lx_k" placeholder="VD: 100"></div>
          <div><label>Độ biến dạng |Δl| (cm):</label><input type="number" step="any" id="ly_lx_dl" placeholder="VD: 5 (tự đổi m)"></div>
        </div>
        <div class="hang-2">
          <div><label>Lực F (N) (hoặc để trống nếu nhập m):</label><input type="number" step="any" id="ly_lx_f" placeholder="VD: 5"></div>
          <div><label>Khối lượng treo m (kg) (g=9.8):</label><input type="number" step="any" id="ly_lx_m" placeholder="VD: 0.5"></div>
        </div>
        <button class="nut-tinh" onclick="ly_tinhLoXo()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_lx_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>

      <div id="ly-s5b" class="ly-sub-panel">
        <h3>Khối lượng riêng & Áp suất chất lỏng (Bài 34)</h3>
        <label>Chọn phép tính:</label>
        <select id="ly_as_mode" onchange="document.getElementById('ly_as_long').classList.toggle('an', this.value!=='long'); document.getElementById('ly_as_klr').classList.toggle('an', this.value!=='klr');">
          <option value="long">Áp suất chất lỏng (Δp = ρ·g·h ; p = p₀ + ρ·g·h)</option>
          <option value="klr">Khối lượng riêng (ρ = m/V) & Áp suất bề mặt (p = F/S)</option>
        </select>
        <div id="ly_as_long">
          <div class="hang-3">
            <div><label>KLR ρ (kg/m³):</label><input type="number" step="any" id="ly_as_rho" value="1000"></div>
            <div><label>Độ sâu h (m):</label><input type="number" step="any" id="ly_as_h" placeholder="VD: 10"></div>
            <div><label>g (m/s²):</label><input type="number" step="any" id="ly_as_g" value="9.8"></div>
          </div>
          <label>Áp suất khí quyển p₀ (Pa):</label>
          <input type="number" step="any" id="ly_as_p0" value="101325">
        </div>
        <div id="ly_as_klr" class="an">
          <div class="hang-2">
            <div><label>Khối lượng m (kg):</label><input type="number" step="any" id="ly_klr_m" placeholder="VD: 5"></div>
            <div><label>Thể tích V (m³):</label><input type="number" step="any" id="ly_klr_v" placeholder="VD: 0.002"></div>
          </div>
          <div class="hang-2">
            <div><label>Áp lực F (N) (tùy chọn):</label><input type="number" step="any" id="ly_klr_f" placeholder="VD: 50"></div>
            <div><label>Diện tích S (m²) (tùy chọn):</label><input type="number" step="any" id="ly_klr_s" placeholder="VD: 0.01"></div>
          </div>
        </div>
        <button class="nut-tinh" onclick="ly_tinhApSuat()" data-i18n="btn_calc">Tính & Giải thích từng bước</button>
        <div id="ly_as_kq" class="hop-kq" data-i18n="res_wait">Kết quả và lời giải từng bước sẽ hiện ở đây...</div>
      </div>
    </div>
  `;

  if (typeof doiNgonNgu === "function" && typeof ngonNgu !== "undefined") {
    doiNgonNgu(ngonNgu);
  }
})();

// ================= ĐIỀU HƯỚNG TAB RIÊNG CHO VẬT LÍ =================
function ly_chuyenTab(idTab, nut) {
  document.querySelectorAll("#screen-ly .ly-main-panel").forEach(el => el.classList.remove("hien"));
  document.querySelectorAll("#screen-ly .ly-tab-btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById(idTab).classList.add("hien");
  nut.classList.add("active");
}
function ly_chuyenCon(idSub, nut) {
  const p = nut.closest(".ly-main-panel");
  p.querySelectorAll(".ly-sub-panel").forEach(el => el.classList.remove("hien"));
  p.querySelectorAll(".ly-sub-btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById(idSub).classList.add("hien");
  nut.classList.add("active");
}

// ================= ĐỔI ĐƠN VỊ SI NHANH =================
function ly_doiDonVi() {
  const loai = document.getElementById("ly_dv_loai").value, v = laySo("ly_dv_val"), hop = document.getElementById("ly_dv_kq");
  if (Number.isNaN(v)) { hop.innerHTML = "Vui lòng nhập giá trị cần đổi."; return; }
  const bang = {
    v: `• ${v} km/h = <strong>${lamTron(v / 3.6)} m/s</strong> (chia 3,6)<br>• ${v} m/s = <strong>${lamTron(v * 3.6)} km/h</strong> (nhân 3,6)`,
    m: `• ${v} g = <strong>${lamTron(v / 1000, 6)} kg</strong><br>• ${v} tấn = <strong>${lamTron(v * 1000)} kg</strong>`,
    l: `• ${v} cm = <strong>${lamTron(v / 100, 6)} m</strong> | ${v} mm = <strong>${lamTron(v / 1000, 6)} m</strong><br>• ${v} km = <strong>${lamTron(v * 1000)} m</strong>`,
    p: `• ${v} kW = <strong>${lamTron(v * 1000)} W</strong> | ${v} MW = <strong>${lamTron(v * 1e6)} W</strong><br>• ${v} HP (mã lực) ≈ <strong>${lamTron(v * 745.7)} W</strong>`,
    pa: `• ${v} atm ≈ <strong>${lamTron(v * 101325)} Pa</strong> | ${v} bar = <strong>${lamTron(v * 1e5)} Pa</strong><br>• ${v} kPa = <strong>${lamTron(v * 1000)} Pa</strong>`,
    rad: `• ${v}° = <strong>${lamTron(v * Math.PI / 180)} rad</strong><br>• ${v} rad ≈ <strong>${lamTron(v * 180 / Math.PI)}°</strong>`
  };
  hop.innerHTML = `<div class="ket-luan">${bang[loai]}</div>`;
}

// ================= CHƯƠNG I & II: ĐỘNG HỌC & SAI SỐ =================
function ly_tinhBDD() {
  const mode = document.getElementById("ly_bdd_mode").value, hop = document.getElementById("ly_bdd_kq");
  if (mode === "roi") {
    const kieu = document.getElementById("ly_roi_kieu").value, val = laySo("ly_roi_val"), g = laySo("ly_roi_g") || 9.8;
    const dtCuoi = laySo("ly_roi_cuoi");
    if (Number.isNaN(val) || val <= 0 || g <= 0) { hop.innerHTML = "Vui lòng nhập giá trị dương hợp lệ."; return; }
    let t, h, v, b1;
    if (kieu === "t") { t = val; h = 0.5 * g * t * t; v = g * t; b1 = `Biết t = ${t} s, g = ${g} m/s²`; }
    else if (kieu === "h") { h = val; t = Math.sqrt(2 * h / g); v = g * t; b1 = `Biết h = ${h} m, g = ${g} m/s²`; }
    else { v = val; t = v / g; h = (v * v) / (2 * g); b1 = `Biết v = ${v} m/s, g = ${g} m/s²`; }
    let them = "";
    if (!Number.isNaN(dtCuoi) && dtCuoi > 0 && dtCuoi < t) {
      const hTruoc = 0.5 * g * Math.pow(t - dtCuoi, 2);
      const sCuoi = h - hTruoc;
      them = `<div class="ket-luan"><strong>Quãng đường rơi trong ${dtCuoi} s cuối:</strong><br>
        • Quãng đường rơi trong (t − ${dtCuoi}) = ${lamTron(t - dtCuoi)} s đầu: h₁ = ½·${g}·(${lamTron(t - dtCuoi)})² = ${lamTron(hTruoc)} m<br>
        • Δs = h − h₁ = ${lamTron(h)} − ${lamTron(hTruoc)} = <strong>${lamTron(sCuoi)} m</strong></div>`;
    }
    hop.innerHTML = `
      <div class="buoc"><strong>Dữ kiện rơi tự do (v₀ = 0):</strong> ${b1}</div>
      <div class="buoc">• Thời gian rơi: t = √(2h/g) = <strong>${lamTron(t)} s</strong><br>
        • Độ cao thả rơi: h = ½·g·t² = <strong>${lamTron(h)} m</strong><br>
        • Vận tốc lúc chạm đất: v = g·t = <strong>${lamTron(v)} m/s</strong> (${lamTron(v * 3.6)} km/h)</div>${them}
    `;
    return;
  }

  const unit = document.getElementById("ly_v_unit").value;
  const fV = x => unit === "kmh" ? x / 3.6 : x;
  let v0 = document.getElementById("ly_v0").value.trim() === "" ? null : fV(laySo("ly_v0"));
  let vt = document.getElementById("ly_vt").value.trim() === "" ? null : fV(laySo("ly_vt"));
  let a = document.getElementById("ly_a").value.trim() === "" ? null : laySo("ly_a");
  let t = document.getElementById("ly_t").value.trim() === "" ? null : laySo("ly_t");
  let d = document.getElementById("ly_d").value.trim() === "" ? null : laySo("ly_d");
  const known = [v0, vt, a, t, d].filter(x => x !== null && !Number.isNaN(x)).length;
  if (known !== 3) { hop.innerHTML = `Bạn đang nhập ${known} ô. Hãy nhập đúng <strong>3 trong 5 đại lượng</strong> (v₀, v_t, a, t, d) để giải!`; return; }

  let steps = [];
  if (unit === "kmh") steps.push(`Đổi đơn vị vận tốc sang m/s (chia 3,6): ${v0 !== null ? "v₀ = " + lamTron(v0) + " m/s " : ""}${vt !== null ? "v_t = " + lamTron(vt) + " m/s" : ""}`);

  if (v0 !== null && vt !== null && t !== null) {
    if (t <= 0) { hop.innerHTML = "Thời gian t phải > 0."; return; }
    a = (vt - v0) / t; d = ((v0 + vt) / 2) * t;
    steps.push(`a = (v_t − v₀)/t = (${lamTron(vt)} − ${lamTron(v0)})/${t} = <strong>${lamTron(a)} m/s²</strong>`);
    steps.push(`d = v₀t + ½at² = <strong>${lamTron(d)} m</strong>`);
  } else if (v0 !== null && a !== null && t !== null) {
    vt = v0 + a * t; d = v0 * t + 0.5 * a * t * t;
    steps.push(`v_t = v₀ + a·t = ${lamTron(v0)} + (${a})·${t} = <strong>${lamTron(vt)} m/s</strong>`);
    steps.push(`d = v₀t + ½at² = <strong>${lamTron(d)} m</strong>`);
  } else if (v0 !== null && vt !== null && a !== null) {
    if (a === 0) { hop.innerHTML = "Gia tốc a = 0 (chuyển động thẳng đều)."; return; }
    t = (vt - v0) / a; d = (vt * vt - v0 * v0) / (2 * a);
    steps.push(`t = (v_t − v₀)/a = <strong>${lamTron(t)} s</strong>`);
    steps.push(`d = (v_t² − v₀²)/(2a) = <strong>${lamTron(d)} m</strong>`);
  } else if (v0 !== null && vt !== null && d !== null) {
    if (d === 0) { hop.innerHTML = "Quãng đường d phải khác 0."; return; }
    a = (vt * vt - v0 * v0) / (2 * d); t = (v0 + vt) !== 0 ? (2 * d) / (v0 + vt) : 0;
    steps.push(`Từ v_t² − v₀² = 2ad ⇒ a = (${lamTron(vt)}² − ${lamTron(v0)}²)/(2·${d}) = <strong>${lamTron(a)} m/s²</strong>`);
    steps.push(`t = (v_t − v₀)/a = <strong>${lamTron(t)} s</strong>`);
  } else if (v0 !== null && a !== null && d !== null) {
    const v2 = v0 * v0 + 2 * a * d;
    if (v2 < 0) { hop.innerHTML = "Vô nghiệm (v₀² + 2ad < 0). Kiểm tra lại dấu của gia tốc a."; return; }
    vt = Math.sqrt(v2); t = a !== 0 ? (vt - v0) / a : (v0 !== 0 ? d / v0 : 0);
    steps.push(`v_t = √(v₀² + 2ad) = √(${lamTron(v0)}² + 2·(${a})·${d}) = <strong>${lamTron(vt)} m/s</strong>`);
    steps.push(`t = (v_t − v₀)/a = <strong>${lamTron(t)} s</strong>`);
  } else if (v0 !== null && t !== null && d !== null) {
    if (t <= 0) { hop.innerHTML = "Thời gian t phải > 0."; return; }
    a = 2 * (d - v0 * t) / (t * t); vt = v0 + a * t;
    steps.push(`Từ d = v₀t + ½at² ⇒ a = 2(d − v₀t)/t² = <strong>${lamTron(a)} m/s²</strong>`);
    steps.push(`v_t = v₀ + a·t = <strong>${lamTron(vt)} m/s</strong>`);
  } else if (vt !== null && a !== null && t !== null) {
    v0 = vt - a * t; d = v0 * t + 0.5 * a * t * t;
    steps.push(`v₀ = v_t − a·t = <strong>${lamTron(v0)} m/s</strong>`);
    steps.push(`d = v₀t + ½at² = <strong>${lamTron(d)} m</strong>`);
  } else if (vt !== null && a !== null && d !== null) {
    const v02 = vt * vt - 2 * a * d;
    if (v02 < 0) { hop.innerHTML = "Vô nghiệm (v_t² − 2ad < 0)."; return; }
    v0 = Math.sqrt(v02); t = a !== 0 ? (vt - v0) / a : 0;
    steps.push(`v₀ = √(v_t² − 2ad) = <strong>${lamTron(v0)} m/s</strong> ; t = <strong>${lamTron(t)} s</strong>`);
  } else if (vt !== null && t !== null && d !== null) {
    if (t <= 0) { hop.innerHTML = "Thời gian t phải > 0."; return; }
    v0 = (2 * d) / t - vt; a = (vt - v0) / t;
    steps.push(`v₀ = 2d/t − v_t = <strong>${lamTron(v0)} m/s</strong> ; a = <strong>${lamTron(a)} m/s²</strong>`);
  } else if (a !== null && t !== null && d !== null) {
    if (t <= 0) { hop.innerHTML = "Thời gian t phải > 0."; return; }
    v0 = (d - 0.5 * a * t * t) / t; vt = v0 + a * t;
    steps.push(`v₀ = (d − ½at²)/t = <strong>${lamTron(v0)} m/s</strong> ; v_t = <strong>${lamTron(vt)} m/s</strong>`);
  }
  const loai = a === 0 ? "Thẳng đều" : ((a * (v0 + vt) >= 0) ? "Thẳng nhanh dần đều (a·v > 0)" : "Thẳng chậm dần đều (a·v < 0)");
  hop.innerHTML = `
    <div class="buoc"><strong>Các bước giải:</strong><br>${steps.map((s, i) => `• Bước ${i + 1}: ${s}`).join("<br>")}</div>
    <div class="ket-luan"><strong>Tổng kết:</strong> v₀ = ${lamTron(v0)} m/s | v_t = ${lamTron(vt)} m/s | a = ${lamTron(a)} m/s² | t = ${lamTron(t)} s | d = ${lamTron(d)} m<br>
      → Tính chất: <strong>${loai}</strong> | Vận tốc TB: ${t > 0 ? lamTron(d / t) + " m/s" : "—"}</div>
  `;
}

function ly_tinhNem() {
  const mode = document.getElementById("ly_nem_mode").value, v0 = laySo("ly_nem_v0"), g = laySo("ly_nem_g") || 9.8, hop = document.getElementById("ly_nem_kq");
  if (Number.isNaN(v0) || v0 < 0 || g <= 0) { hop.innerHTML = "Vui lòng nhập v₀ ≥ 0 và g > 0."; return; }
  if (mode === "ngang") {
    const H = laySo("ly_nem_h");
    if (Number.isNaN(H) || H <= 0) { hop.innerHTML = "Nhập độ cao H > 0."; return; }
    const t = Math.sqrt(2 * H / g), L = v0 * t, vy = g * t, v = Math.hypot(v0, vy);
    hop.innerHTML = `
      <div class="buoc"><strong>Bước 1 (Thời gian rơi — chỉ phụ thuộc độ cao H):</strong><br>
        t = √(2H/g) = √(2·${H}/${g}) ≈ <strong>${lamTron(t)} s</strong></div>
      <div class="buoc"><strong>Bước 2 (Tầm bay xa L):</strong><br>
        L = v₀ · t = ${v0} · ${lamTron(t)} ≈ <strong>${lamTron(L)} m</strong></div>
      <div class="ket-luan"><strong>Bước 3 (Vận tốc lúc chạm đất):</strong><br>
        v_x = ${v0} m/s ; v_y = g·t = ${lamTron(vy)} m/s ⇒ v = √(v_x² + v_y²) ≈ <strong>${lamTron(v)} m/s</strong></div>
    `;
  } else {
    const goc = laySo("ly_nem_goc");
    if (Number.isNaN(goc) || goc <= 0 || goc >= 90) { hop.innerHTML = "Nhập góc ném xiên α trong khoảng (0°; 90°)."; return; }
    const rad = sangRadian(goc), v0x = v0 * Math.cos(rad), v0y = v0 * Math.sin(rad);
    const H = (v0y * v0y) / (2 * g), tLen = v0y / g, tBay = 2 * tLen, L = (v0 * v0 * Math.sin(2 * rad)) / g;
    hop.innerHTML = `
      <div class="buoc"><strong>Bước 1 (Phân tích vận tốc ban đầu):</strong><br>
        • v₀ₓ = v₀·cos ${goc}° = <strong>${lamTron(v0x)} m/s</strong> (không đổi, cũng là v_min tại đỉnh)<br>
        • v₀ᵧ = v₀·sin ${goc}° = <strong>${lamTron(v0y)} m/s</strong></div>
      <div class="buoc"><strong>Bước 2 (Tầm cao H & Thời gian chuyển động):</strong><br>
        • Tầm cao cực đại: H = v₀²·sin²α / (2g) ≈ <strong>${lamTron(H)} m</strong><br>
        • Thời gian lên đỉnh: t₁ = v₀ᵧ/g ≈ <strong>${lamTron(tLen)} s</strong> ⇒ Tổng thời gian bay: t = 2t₁ ≈ <strong>${lamTron(tBay)} s</strong></div>
      <div class="ket-luan"><strong>Bước 3 (Tầm bay xa L):</strong> L = v₀²·sin(2α)/g = v₀ₓ·t ≈ <strong>${lamTron(L)} m</strong></div>
    `;
  }
}

function ly_tinhCongV() {
  const v12 = laySo("ly_v12"), v23 = laySo("ly_v23"), dir = document.getElementById("ly_vh_dir").value, hop = document.getElementById("ly_vh_kq");
  if (Number.isNaN(v12) || Number.isNaN(v23) || v12 < 0 || v23 < 0) { hop.innerHTML = "Nhập đủ v₁₂ ≥ 0 và v₂₃ ≥ 0."; return; }
  let kq, ct, goc = "";
  if (dir === "cung") { kq = v12 + v23; ct = `Cùng chiều: v₁₃ = v₁₂ + v₂₃ = ${v12} + ${v23}`; }
  else if (dir === "nguoc") { kq = Math.abs(v12 - v23); ct = `Ngược chiều: v₁₃ = |v₁₂ − v₂₃| = |${v12} − ${v23}|`; }
  else if (dir === "vuong") {
    kq = Math.hypot(v12, v23); ct = `Vuông góc (Pythagore): v₁₃ = √(${v12}² + ${v23}²)`;
    goc = `<br>• Góc lệch so với hướng v⃗₁₂: tan α = v₂₃/v₁₂ ⇒ <strong>α ≈ ${lamTron(sangDo(Math.atan2(v23, v12)), 2)}°</strong>`;
  } else {
    const a = laySo("ly_vh_goc");
    if (Number.isNaN(a) || a < 0 || a > 180) { hop.innerHTML = "Nhập góc α ∈ [0°; 180°]."; return; }
    kq = Math.sqrt(Math.max(0, v12 * v12 + v23 * v23 + 2 * v12 * v23 * Math.cos(sangRadian(a))));
    ct = `Hợp góc ${a}°: v₁₃ = √(${v12}² + ${v23}² + 2·${v12}·${v23}·cos ${a}°)`;
  }
  hop.innerHTML = `<div class="buoc"><strong>Công thức cộng vận tốc v⃗₁₃ = v⃗₁₂ + v⃗₂₃:</strong><br>${ct}</div>
    <div class="ket-luan"><strong>Kết quả:</strong> v₁₃ ≈ <strong>${lamTron(kq)}</strong> (cùng đơn vị với v₁₂, v₂₃)${goc}</div>`;
}

function ly_tinhSaiSo() {
  const mode = document.getElementById("ly_ss_mode").value, hop = document.getElementById("ly_ss_kq");
  if (mode === "tt") {
    const vals = document.getElementById("ly_ss_vals").value.trim().split(/[\s,;]+/).filter(Boolean).map(Number);
    const dc = laySo("ly_ss_dc") || 0;
    if (!vals.length || vals.some(Number.isNaN)) { hop.innerHTML = "Nhập các giá trị đo hợp lệ (dùng dấu chấm cho số thập phân)."; return; }
    const n = vals.length, tb = vals.reduce((s, x) => s + x, 0) / n;
    const dArr = vals.map(x => Math.abs(tb - x));
    const dNgauNhien = dArr.reduce((s, x) => s + x, 0) / n;
    const dTong = dNgauNhien + dc, tiDoi = tb !== 0 ? (dTong / Math.abs(tb)) * 100 : 0;
    hop.innerHTML = `
      <div class="buoc"><strong>Bước 1 (Giá trị trung bình ${n} lần đo):</strong> Ā = <strong>${lamTron(tb, 5)}</strong></div>
      <div class="buoc"><strong>Bước 2 (Sai số ngẫu nhiên từng lần ΔAᵢ = |Ā − Aᵢ|):</strong><br>
        ${dArr.map((x, i) => `ΔA<sub>${i + 1}</sub>=${lamTron(x, 5)}`).join(" ; ")}<br>
        ⇒ Sai số ngẫu nhiên TB: ΔĀ = <strong>${lamTron(dNgauNhien, 5)}</strong></div>
      <div class="buoc"><strong>Bước 3 (Sai số tuyệt đối & tỉ đối):</strong><br>
        • ΔA = ΔĀ + ΔA_dc = ${lamTron(dNgauNhien, 5)} + ${dc} = <strong>${lamTron(dTong, 5)}</strong><br>
        • Sai số tỉ đối: δA = (ΔA / Ā)·100% ≈ <strong>${lamTron(tiDoi, 2)}%</strong></div>
      <div class="ket-luan"><strong>Ghi kết quả đo:</strong> A = <strong>${lamTron(tb, 4)} ± ${lamTron(dTong, 4)}</strong></div>
    `;
  } else {
    const s = laySo("ly_gt_s"), ds = laySo("ly_gt_ds"), t = laySo("ly_gt_t"), dt = laySo("ly_gt_dt");
    if ([s, ds, t, dt].some(Number.isNaN) || s <= 0 || t <= 0 || ds < 0 || dt < 0) { hop.innerHTML = "Nhập đủ s̄, t̄ > 0 và Δs, Δt ≥ 0."; return; }
    const v = s / t, dS = (ds / s) * 100, dT = (dt / t) * 100, dV = dS + dT, Dv = v * dV / 100;
    hop.innerHTML = `
      <div class="buoc"><strong>Bước 1 (Tốc độ trung bình):</strong> v̄ = s̄ / t̄ = ${s} / ${t} = <strong>${lamTron(v, 4)}</strong></div>
      <div class="buoc"><strong>Bước 2 (Sai số tỉ đối của thương v = s/t):</strong><br>
        • δs = ${lamTron(dS, 2)}% &nbsp;|&nbsp; δt = ${lamTron(dT, 2)}% ⇒ <strong>δv = δs + δt = ${lamTron(dV, 2)}%</strong></div>
      <div class="ket-luan"><strong>Bước 3 (Sai số tuyệt đối & Kết quả):</strong><br>
        Δv = v̄ · δv = <strong>${lamTron(Dv, 4)}</strong> ⇒ <strong>v = ${lamTron(v, 3)} ± ${lamTron(Dv, 3)}</strong></div>
    `;
  }
}

// ================= CHƯƠNG III: ĐỘNG LỰC HỌC =================
function ly_tinhLuc() {
  const m = document.getElementById("ly_f_mode").value, hop = document.getElementById("ly_f_kq");
  if (m === "hl") {
    const f1 = laySo("ly_f1"), f2 = laySo("ly_f2"), goc = laySo("ly_fgoc"), kl = laySo("ly_fm");
    if ([f1, f2, goc].some(Number.isNaN) || f1 < 0 || f2 < 0 || goc < 0 || goc > 180) { hop.innerHTML = "Nhập F₁, F₂ ≥ 0 và góc α ∈ [0°; 180°]."; return; }
    const F = Math.sqrt(Math.max(0, f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(sangRadian(goc))));
    let them = "";
    if (!Number.isNaN(kl) && kl > 0) them = `<div class="ket-luan"><strong>Định luật 2 Newton (m = ${kl} kg):</strong> a = F/m = ${lamTron(F)}/${kl} = <strong>${lamTron(F / kl)} m/s²</strong></div>`;
    hop.innerHTML = `
      <div class="buoc"><strong>Quy tắc hình bình hành:</strong> F = √(F₁² + F₂² + 2·F₁·F₂·cos α)</div>
      <div class="buoc">F = √(${f1}² + ${f2}² + 2·${f1}·${f2}·cos ${goc}°) ≈ <strong>${lamTron(F)} N</strong></div>${them}
    `;
  } else {
    const rho = laySo("ly_fa_rho"), V = laySo("ly_fa_v"), g = laySo("ly_fa_g") || 9.8, kl = laySo("ly_fa_m");
    if ([rho, V].some(Number.isNaN) || rho <= 0 || V <= 0) { hop.innerHTML = "Nhập ρ > 0 và V > 0."; return; }
    const FA = rho * g * V;
    let ss = "";
    if (!Number.isNaN(kl) && kl > 0) {
      const P = kl * g;
      const tt = P > FA ? "P > F_A → Vật chìm xuống" : (Math.abs(P - FA) < 1e-6 ? "P = F_A → Vật lơ lửng" : "P < F_A → Vật nổi lên");
      ss = `<div class="ket-luan">Trọng lượng P = m·g = ${kl}·${g} = <strong>${lamTron(P)} N</strong> ⇒ <strong>${tt}</strong></div>`;
    }
    hop.innerHTML = `<div class="buoc"><strong>Lực đẩy Archimedes:</strong> F_A = ρ·g·V = ${rho}·${g}·${V} = <strong>${lamTron(FA)} N</strong></div>${ss}`;
  }
}

function ly_tinhMaSat() {
  const mode = document.getElementById("ly_ms_mode").value, m = laySo("ly_ms_m"), mu = laySo("ly_ms_mu"), g = laySo("ly_ms_g") || 9.8, hop = document.getElementById("ly_ms_kq");
  if ([m, mu].some(Number.isNaN) || m <= 0 || mu < 0) { hop.innerHTML = "Nhập khối lượng m > 0 và hệ số ma sát μ ≥ 0."; return; }
  if (mode === "ngang") {
    const fStr = document.getElementById("ly_ms_f").value.trim(), beta = laySo("ly_ms_beta") || 0;
    const rad = sangRadian(beta);
    if (fStr === "") {
      const Fdeu = (mu * m * g) / (Math.cos(rad) + mu * Math.sin(rad));
      hop.innerHTML = `
        <div class="buoc"><strong>Bài toán tìm lực kéo F để vật trượt đều (a = 0) với góc chếch β = ${beta}°:</strong><br>
          • Chiếu Oy: N = mg − F·sin β ⇒ F_ms = μ(mg − F·sin β)<br>
          • Chiếu Ox (a = 0): F·cos β = F_ms ⇒ F = μ·m·g / (cos β + μ·sin β)</div>
        <div class="ket-luan"><strong>Kết quả:</strong> Lực kéo để vật chuyển động thẳng đều là <strong>F ≈ ${lamTron(Fdeu)} N</strong>.</div>
      `;
      return;
    }
    const F = parseFloat(fStr), N = Math.max(0, m * g - F * Math.sin(rad)), Fms = mu * N, Fx = F * Math.cos(rad);
    if (Fx <= Fms + 1e-9) {
      hop.innerHTML = `<div class="buoc">Áp lực N = ${lamTron(N)} N ⇒ F_ms = μ·N = <strong>${lamTron(Fms)} N</strong>.</div>
        <div class="ket-luan">Thành phần kéo ngang F·cos ${beta}° = ${lamTron(Fx)} N ≤ F_ms nên <strong>vật chưa trượt (hoặc trượt đều nếu bằng nhau, a = 0)</strong>.</div>`;
    } else {
      const a = (Fx - Fms) / m;
      hop.innerHTML = `
        <div class="buoc"><strong>Bước 1 (Áp lực & Ma sát trượt):</strong><br>
          • N = mg − F·sin ${beta}° = <strong>${lamTron(N)} N</strong><br>
          • F_ms = μ·N = ${mu}·${lamTron(N)} = <strong>${lamTron(Fms)} N</strong></div>
        <div class="ket-luan"><strong>Bước 2 (Định luật 2 Newton theo Ox):</strong><br>
          a = (F·cos ${beta}° − F_ms) / m = (${lamTron(Fx)} − ${lamTron(Fms)}) / ${m} = <strong>${lamTron(a)} m/s²</strong></div>
      `;
    }
  } else {
    const alpha = laySo("ly_ms_alpha"), L = laySo("ly_ms_l");
    if (Number.isNaN(alpha) || alpha <= 0 || alpha >= 90) { hop.innerHTML = "Nhập góc nghiêng α trong (0°; 90°)."; return; }
    const rad = sangRadian(alpha), N = m * g * Math.cos(rad), Fms = mu * N, Px = m * g * Math.sin(rad);
    const a = g * (Math.sin(rad) - mu * Math.cos(rad));
    let them = "";
    if (a <= 0) them = `<div class="ket-luan">Vì sin ${alpha}° ≤ μ·cos ${alpha}° (Pₓ ≤ F_ms) nên <strong>vật không tự trượt xuống được (a = 0)</strong>.</div>`;
    else {
      const tStr = (!Number.isNaN(L) && L > 0) ? `<br>• Thời gian trượt hết dốc dài ${L} m: t = √(2L/a) = <strong>${lamTron(Math.sqrt(2 * L / a))} s</strong>` : "";
      them = `<div class="ket-luan"><strong>Gia tốc trượt xuống dốc:</strong> a = g(sin α − μ·cos α) = <strong>${lamTron(a)} m/s²</strong>${tStr}</div>`;
    }
    hop.innerHTML = `<div class="buoc"><strong>Phân tích trọng lực trên dốc α = ${alpha}°:</strong><br>
      • Pₓ = mg·sin α = ${lamTron(Px)} N | N = Pᵧ = mg·cos α = ${lamTron(N)} N | F_ms = μN = ${lamTron(Fms)} N</div>${them}`;
  }
}

function ly_tinhMoment() {
  const m = document.getElementById("ly_m_mode").value, hop = document.getElementById("ly_m_kq");
  if (m === "don") {
    const F = laySo("ly_m_f"), d = laySo("ly_m_d");
    if (Number.isNaN(F) || Number.isNaN(d) || F < 0 || d < 0) { hop.innerHTML = "Nhập F ≥ 0 và cánh tay đòn d ≥ 0."; return; }
    hop.innerHTML = `<div class="ket-luan"><strong>Moment lực / Ngẫu lực:</strong> M = F · d = ${F} · ${d} = <strong>${lamTron(F * d)} N.m</strong></div>`;
  } else {
    const get = id => document.getElementById(id).value.trim() === "" ? null : laySo(id);
    const f1 = get("ly_cb_f1"), d1 = get("ly_cb_d1"), f2 = get("ly_cb_f2"), d2 = get("ly_cb_d2");
    if ([f1, d1, f2, d2].filter(x => x !== null && !Number.isNaN(x)).length !== 3) { hop.innerHTML = "Hãy nhập đúng 3 ô, để trống 1 ô cần tìm."; return; }
    let kq = "";
    if (f1 === null) kq = `F₁ = (F₂·d₂)/d₁ = (${f2}·${d2})/${d1} = <strong>${lamTron(f2 * d2 / d1)} N</strong>`;
    else if (d1 === null) kq = `d₁ = (F₂·d₂)/F₁ = (${f2}·${d2})/${f1} = <strong>${lamTron(f2 * d2 / f1)} m</strong>`;
    else if (f2 === null) kq = `F₂ = (F₁·d₁)/d₂ = (${f1}·${d1})/${d2} = <strong>${lamTron(f1 * d1 / d2)} N</strong>`;
    else kq = `d₂ = (F₁·d₁)/F₂ = (${f1}·${d1})/${f2} = <strong>${lamTron(f1 * d1 / f2)} m</strong>`;
    hop.innerHTML = `<div class="buoc"><strong>Áp dụng quy tắc Moment lực:</strong> M₁ = M₂ ⇔ F₁·d₁ = F₂·d₂</div><div class="ket-luan">⇒ ${kq}</div>`;
  }
}

// ================= CHƯƠNG IV: CÔNG, CÔNG SUẤT, HIỆU SUẤT, CƠ NĂNG =================
function ly_tinhCong() {
  const m = document.getElementById("ly_c_mode").value, hop = document.getElementById("ly_c_kq");
  if (m === "cong") {
    const F = laySo("ly_c_f"), d = laySo("ly_c_d"), goc = laySo("ly_c_goc") || 0, t = laySo("ly_c_t");
    if ([F, d].some(Number.isNaN)) { hop.innerHTML = "Nhập đủ lực F và độ dịch chuyển d."; return; }
    let cG = Math.cos(sangRadian(goc)); if (Math.abs(cG) < 1e-12) cG = 0;
    const A = F * d * cG;
    const loai = A > 0 ? "Công phát động (A > 0)" : (A < 0 ? "Công cản (A < 0)" : "Lực không sinh công (A = 0)");
    const cs = (!Number.isNaN(t) && t > 0) ? `<div class="ket-luan"><strong>Công suất trung bình:</strong> 𝒫 = A / t = ${lamTron(A)} / ${t} = <strong>${lamTron(A / t)} W</strong> (${lamTron(A / t / 1000)} kW)</div>` : "";
    hop.innerHTML = `
      <div class="buoc"><strong>Công cơ học:</strong> A = F·d·cos α = ${F}·${d}·cos(${goc}°) = <strong>${lamTron(A)} J</strong> (${lamTron(A / 1000)} kJ)</div>
      <div class="buoc"><strong>Nhận xét:</strong> ${loai}</div>${cs}
    `;
  } else {
    const ci = laySo("ly_hs_ci"), tp = laySo("ly_hs_tp");
    if ([ci, tp].some(Number.isNaN) || tp <= 0 || ci < 0) { hop.innerHTML = "Nhập số liệu hợp lệ (toàn phần > 0)."; return; }
    const H = (ci / tp) * 100;
    hop.innerHTML = `<div class="ket-luan"><strong>Hiệu suất:</strong> H = (${ci} / ${tp}) × 100% = <strong>${lamTron(H, 2)}%</strong><br>
      → Phần năng lượng hao phí: ${lamTron(tp - ci)} (${lamTron(100 - H, 2)}%)</div>`;
  }
}

function ly_tinhCoNang() {
  const m = laySo("ly_e_m"), g = laySo("ly_e_g") || 9.8, v1 = laySo("ly_e_v1") || 0, h1 = laySo("ly_e_h1") || 0;
  const h2Str = document.getElementById("ly_e_h2").value.trim(), hop = document.getElementById("ly_e_kq");
  if (Number.isNaN(m) || m <= 0) { hop.innerHTML = "Nhập khối lượng m > 0."; return; }
  const wd = 0.5 * m * v1 * v1, wt = m * g * h1, W = wd + wt;
  const hMax = W / (m * g), vMax = Math.sqrt(Math.max(0, 2 * W / m));
  let b2 = "";
  if (h2Str !== "") {
    const h2 = parseFloat(h2Str), wt2 = m * g * h2, wd2 = W - wt2;
    b2 = wd2 < -1e-9
      ? `<div class="ket-luan">Độ cao h₂ = ${h2} m vượt quá độ cao cực đại (${lamTron(hMax)} m) nên vật không lên tới được!</div>`
      : `<div class="ket-luan"><strong>Tại độ cao h₂ = ${h2} m (Bảo toàn cơ năng W₂ = W):</strong><br>
          • W_t2 = ${lamTron(wt2)} J ⇒ W_đ2 = W − W_t2 = ${lamTron(Math.max(0, wd2))} J<br>
          • Vận tốc v₂ = √(2·W_đ2 / m) = <strong>${lamTron(Math.sqrt(Math.max(0, 2 * wd2 / m)))} m/s</strong></div>`;
  }
  hop.innerHTML = `
    <div class="buoc"><strong>Tại vị trí 1 (v₁ = ${v1} m/s, h₁ = ${h1} m):</strong><br>
      • Động năng: W_đ = ½mv₁² = <strong>${lamTron(wd)} J</strong><br>
      • Thế năng trọng trường: W_t = mgh₁ = <strong>${lamTron(wt)} J</strong><br>
      • Cơ năng toàn phần: W = W_đ + W_t = <strong>${lamTron(W)} J</strong></div>
    <div class="buoc"><strong>Hệ quả bảo toàn cơ năng:</strong><br>
      • Độ cao cực đại vật đạt được (khi v = 0): h_max = W/(mg) = <strong>${lamTron(hMax)} m</strong><br>
      • Vận tốc cực đại tại mốc thế năng (h = 0): v_max = √(2W/m) = <strong>${lamTron(vMax)} m/s</strong></div>${b2}
  `;
}

// ================= CHƯƠNG V & VI: ĐỘNG LƯỢNG & TRÒN ĐỀU =================
function ly_tinhDongLuong() {
  const m = document.getElementById("ly_p_mode").value, hop = document.getElementById("ly_p_kq");
  if (m === "vc") {
    const m1 = laySo("ly_vc_m1"), v1 = laySo("ly_vc_v1"), m2 = laySo("ly_vc_m2"), v2 = laySo("ly_vc_v2") || 0;
    if ([m1, v1, m2].some(Number.isNaN) || m1 <= 0 || m2 <= 0) { hop.innerHTML = "Nhập m₁, m₂ > 0 và vận tốc hợp lệ."; return; }
    const p1 = m1 * v1, p2 = m2 * v2, v = (p1 + p2) / (m1 + m2);
    const wdTruoc = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2, wdSau = 0.5 * (m1 + m2) * v * v;
    hop.innerHTML = `
      <div class="buoc"><strong>Bước 1 (Động lượng trước va chạm):</strong><br>
        p₁ = ${lamTron(p1)} kg.m/s | p₂ = ${lamTron(p2)} kg.m/s ⇒ p_hệ = ${lamTron(p1 + p2)} kg.m/s</div>
      <div class="ket-luan"><strong>Bước 2 (Bảo toàn động lượng — va chạm mềm):</strong><br>
        v = (m₁v₁ + m₂v₂)/(m₁ + m₂) = <strong>${lamTron(v)} m/s</strong> (${v >= 0 ? "theo chiều dương" : "ngược chiều dương"})<br>
        • Nhiệt lượng / phần cơ năng chuyển hóa: ΔW = ${lamTron(wdTruoc - wdSau)} J</div>
    `;
  } else {
    const kl = laySo("ly_xl_m"), dt = laySo("ly_xl_dt"), v1 = laySo("ly_xl_v1") || 0, v2 = laySo("ly_xl_v2");
    if ([kl, dt, v2].some(Number.isNaN) || kl <= 0 || dt <= 0) { hop.innerHTML = "Nhập m > 0, Δt > 0 và v₂."; return; }
    const dp = kl * (v2 - v1), F = dp / dt;
    hop.innerHTML = `
      <div class="buoc"><strong>Độ biến thiên động lượng (Xung lượng):</strong> Δp = m(v₂ − v₁) = ${kl}·(${v2} − ${v1}) = <strong>${lamTron(dp)} kg.m/s (N.s)</strong></div>
      <div class="ket-luan"><strong>Lực tác dụng trung bình:</strong> F = Δp / Δt = <strong>${lamTron(F)} N</strong></div>
    `;
  }
}

function ly_tinhTron() {
  const r = laySo("ly_tr_r"), m = laySo("ly_tr_m"), kieu = document.getElementById("ly_tr_kieu").value, val = laySo("ly_tr_val"), hop = document.getElementById("ly_tr_kq");
  if (Number.isNaN(r) || r <= 0 || Number.isNaN(val) || val <= 0) { hop.innerHTML = "Nhập bán kính r > 0 và giá trị đã biết > 0."; return; }
  let w, v, T, f;
  if (kieu === "v") { v = val; w = v / r; T = 2 * Math.PI / w; f = 1 / T; }
  else if (kieu === "w") { w = val; v = w * r; T = 2 * Math.PI / w; f = 1 / T; }
  else if (kieu === "T") { T = val; f = 1 / T; w = 2 * Math.PI / T; v = w * r; }
  else { f = val; T = 1 / f; w = 2 * Math.PI * f; v = w * r; }
  const aht = w * w * r;
  const fht = (!Number.isNaN(m) && m > 0) ? `<div class="ket-luan"><strong>Lực hướng tâm (m = ${m} kg):</strong> F_ht = m·a_ht = <strong>${lamTron(m * aht)} N</strong></div>` : "";
  hop.innerHTML = `
    <div class="buoc"><strong>Các đại lượng động học (r = ${r} m):</strong><br>
      • Tốc độ góc: ω = <strong>${lamTron(w)} rad/s</strong> &nbsp;|&nbsp; Tốc độ dài: v = ω·r = <strong>${lamTron(v)} m/s</strong><br>
      • Chu kì: T = 2π/ω = <strong>${lamTron(T)} s</strong> &nbsp;|&nbsp; Tần số: f = 1/T = <strong>${lamTron(f)} Hz</strong></div>
    <div class="buoc"><strong>Gia tốc hướng tâm:</strong> a_ht = v²/r = ω²·r = <strong>${lamTron(aht)} m/s²</strong></div>${fht}
  `;
}

// ================= CHƯƠNG VII: LÒ XO (HOOKE) & ÁP SUẤT CHẤT LỎNG =================
function ly_tinhLoXo() {
  const mode = document.getElementById("ly_lx_mode").value, k = laySo("ly_lx_k"), dlCm = laySo("ly_lx_dl");
  const fIn = laySo("ly_lx_f"), mIn = laySo("ly_lx_m"), hop = document.getElementById("ly_lx_kq");
  const F = !Number.isNaN(fIn) ? fIn : (!Number.isNaN(mIn) ? mIn * 9.8 : NaN);
  const dl = dlCm / 100;
  if (mode === "F") {
    if (Number.isNaN(k) || Number.isNaN(dlCm) || k <= 0) { hop.innerHTML = "Nhập độ cứng k > 0 và |Δl| (cm)."; return; }
    hop.innerHTML = `<div class="buoc">Đổi |Δl| = ${dlCm} cm = ${lamTron(Math.abs(dl), 5)} m.</div>
      <div class="ket-luan"><strong>Lực đàn hồi (Định luật Hooke):</strong> F_đh = k·|Δl| = ${k}·${lamTron(Math.abs(dl), 5)} = <strong>${lamTron(k * Math.abs(dl))} N</strong></div>`;
  } else if (mode === "k") {
    if (Number.isNaN(F) || Number.isNaN(dlCm) || dlCm === 0) { hop.innerHTML = "Nhập lực F (hoặc khối lượng m) và |Δl| ≠ 0."; return; }
    hop.innerHTML = `<div class="buoc">Lực F = ${lamTron(F)} N ; |Δl| = ${lamTron(Math.abs(dl), 5)} m.</div>
      <div class="ket-luan"><strong>Độ cứng lò xo:</strong> k = F / |Δl| = <strong>${lamTron(F / Math.abs(dl))} N/m</strong></div>`;
  } else {
    if (Number.isNaN(F) || Number.isNaN(k) || k <= 0) { hop.innerHTML = "Nhập độ cứng k > 0 và lực F (hoặc m)."; return; }
    const resM = F / k;
    hop.innerHTML = `<div class="buoc">Lực F = ${lamTron(F)} N ; k = ${k} N/m.</div>
      <div class="ket-luan"><strong>Độ biến dạng:</strong> |Δl| = F / k = <strong>${lamTron(resM, 5)} m = ${lamTron(resM * 100, 3)} cm</strong></div>`;
  }
}

function ly_tinhApSuat() {
  const mode = document.getElementById("ly_as_mode").value, hop = document.getElementById("ly_as_kq");
  if (mode === "long") {
    const rho = laySo("ly_as_rho"), h = laySo("ly_as_h"), g = laySo("ly_as_g") || 9.8, p0 = laySo("ly_as_p0") || 0;
    if ([rho, h].some(Number.isNaN) || rho <= 0 || h < 0) { hop.innerHTML = "Nhập ρ > 0 và độ sâu h ≥ 0."; return; }
    const dp = rho * g * h, p = p0 + dp;
    hop.innerHTML = `
      <div class="buoc"><strong>Áp suất do cột chất lỏng gây ra:</strong> Δp = ρ·g·h = ${rho}·${g}·${h} = <strong>${lamTron(dp)} Pa</strong> (${lamTron(dp / 1000)} kPa)</div>
      <div class="ket-luan"><strong>Áp suất tuyệt đối ở độ sâu ${h} m:</strong> p = p₀ + ρ·g·h = <strong>${lamTron(p)} Pa</strong> (≈ ${lamTron(p / 101325, 3)} atm)</div>
    `;
  } else {
    const m = laySo("ly_klr_m"), V = laySo("ly_klr_v"), F = laySo("ly_klr_f"), S = laySo("ly_klr_s");
    let html = "";
    if (!Number.isNaN(m) && !Number.isNaN(V) && V > 0) html += `<div class="buoc"><strong>Khối lượng riêng:</strong> ρ = m / V = ${m} / ${V} = <strong>${lamTron(m / V)} kg/m³</strong></div>`;
    if (!Number.isNaN(F) && !Number.isNaN(S) && S > 0) html += `<div class="ket-luan"><strong>Áp suất trên mặt tiếp xúc:</strong> p = F / S = ${F} / ${S} = <strong>${lamTron(F / S)} Pa</strong></div>`;
    hop.innerHTML = html || "Vui lòng nhập cặp (m, V) hoặc cặp (F, S) hợp lệ.";
  }
}

// =============================================================================
// 🤖 GIA SƯ VẬT LÍ 10 OFFLINE PRO (16 DẠNG BÀI TỪ VĂN BẢN — TỰ ĐỔI ĐƠN VỊ SI)
// =============================================================================
function ly_napMau(loai) {
  const mau = {
    bdd: "Một vận động viên đua xe đạp vượt qua vạch đích với tốc độ 10 m/s. Sau đó đi chậm dần đều thêm 20 m mới dừng lại. Tính gia tốc và thời gian để dừng lại.",
    roitudo: "Một người thả một hòn bi rơi tự do từ trên cao xuống đất và đo được thời gian rơi là 3,1 s. Lấy g = 9,8 m/s². Tính độ cao thả rơi, vận tốc chạm đất và quãng đường rơi trong 0,5 s cuối.",
    nemngang: "Một máy bay chở hàng đang bay ngang ở độ cao 490 m với vận tốc 100 m/s thì thả một gói hàng cứu trợ. Lấy g = 9,8 m/s². Tính thời gian rơi, tầm xa và vận tốc chạm đất.",
    nemxien: "Một người nhảy xa với vận tốc ban đầu 7,5 m/s theo phương xiên 30 độ so với phương nằm ngang. Lấy g = 9,8 m/s². Tính tầm cao, thời gian bay và tầm xa.",
    congv: "Một ca nô chạy trong hồ yên lặng với vận tốc 18 km/h. Nếu ca nô chạy vuông góc qua sông có dòng chảy 5 m/s thì vận tốc tổng hợp so với bờ là bao nhiêu?",
    masatngang: "Một người đẩy thùng hàng khối lượng 50 kg trượt trên sàn ngang với lực 180 N. Biết hệ số ma sát trượt là 0,25. Lấy g = 9,8 m/s². Tính gia tốc của thùng hàng.",
    docnghieng: "Một chiếc hộp gỗ trượt không vận tốc đầu từ đỉnh tấm gỗ dài 2 m đặt nghiêng 30 độ so với phương ngang. Hệ số ma sát là 0,2. Lấy g = 9,8 m/s². Tính gia tốc và thời gian trượt hết dốc.",
    bapbenh: "Trên chiếc bập bênh cân bằng, người chị có trọng lượng 300 N ngồi cách trục quay 1 m, người em có trọng lượng 200 N. Hỏi người em phải ngồi cách trục quay bao nhiêu mét?",
    congsuat: "Một người kéo thùng nước khối lượng 15 kg từ giếng sâu 8 m lên đều trong 10 s. Lấy g = 10 m/s². Tính công và công suất của người kéo.",
    conang: "Thả một vật khối lượng 2 kg từ độ cao 20 m so với mặt đất, lấy g = 10 m/s². Tính cơ năng và vận tốc của vật khi chạm đất.",
    vacham: "Một vật khối lượng 2 kg chuyển động với vận tốc 6 m/s đến va chạm mềm (dính vào) một vật khối lượng 4 kg đang đứng yên. Tính vận tốc chung sau va chạm.",
    trondeu: "Một vật khối lượng 2 kg chuyển động tròn đều trên quỹ đạo bán kính 0,5 m với tốc độ 4 m/s. Tính tốc độ góc, chu kì, gia tốc hướng tâm và lực hướng tâm.",
    loxo: "Treo một vật khối lượng 500 g vào đầu dưới một lò xo có độ cứng k = 100 N/m. Lấy g = 9,8 m/s². Tính độ dãn của lò xo khi vật cân bằng.",
    apsuat: "Tính áp suất chất lỏng và áp suất tuyệt đối ở độ sâu 10 m dưới mặt nước biển có khối lượng riêng 1030 kg/m³. Lấy g = 9,8 m/s²."
  };
  document.getElementById("ly_debai").value = mau[loai] || "";
  ly_giaiBaiDo();
}

function ly_layDonVi(text, regex) {
  const ds = [];
  let m;
  while ((m = regex.exec(text)) !== null) {
    ds.push({ val: parseFloat(m[1]), unit: (m[2] || "").toLowerCase(), raw: m[0] });
  }
  return ds;
}

function ly_giaiBaiDo() {
  const goc = document.getElementById("ly_debai").value.trim();
  const hop = document.getElementById("ly_gs_kq");
  if (!goc) { hop.innerHTML = "Vui lòng nhập hoặc dán đề bài Vật lí 10 vào ô phía trên."; return; }

  const clean = goc.toLowerCase().replace(/−/g, "-").replace(/(\d),(?=\d)/g, "$1.");
  const mG = clean.match(/g\s*=\s*(\d+(?:\.\d+)?)/);
  const g = mG ? parseFloat(mG[1]) : 9.8;

  // Trích đại lượng kèm đơn vị và tự đổi sang hệ SI
  const dsV = ly_layDonVi(clean, /(-?\d+(?:\.\d+)?)\s*(km\/h|m\/s)\b/g).map(x => ({ ...x, si: x.unit === "km/h" ? x.val / 3.6 : x.val }));
  const dsM = ly_layDonVi(clean, /(\d+(?:\.\d+)?)\s*(tấn|kg|g)\b/g).map(x => ({ ...x, si: x.unit === "g" ? x.val / 1000 : (x.unit === "tấn" ? x.val * 1000 : x.val) }));
  const dsL = ly_layDonVi(clean, /(\d+(?:\.\d+)?)\s*(km|cm|mm|m)\b(?![\/\^2²3³])/g).map(x => ({ ...x, si: x.unit === "cm" ? x.val / 100 : (x.unit === "mm" ? x.val / 1000 : (x.unit === "km" ? x.val * 1000 : x.val)) }));
  const dsT = ly_layDonVi(clean, /(\d+(?:\.\d+)?)\s*(phút|giờ|s|giây)\b/g).map(x => ({ ...x, si: x.unit === "phút" ? x.val * 60 : (x.unit === "giờ" ? x.val * 3600 : x.val) }));
  const dsF = ly_layDonVi(clean, /(\d+(?:\.\d+)?)\s*(kn|n)\b(?!\/m|\.)/g).map(x => ({ ...x, si: x.unit === "kn" ? x.val * 1000 : x.val }));
  const dsGoc = ly_layDonVi(clean, /(\d+(?:\.\d+)?)\s*(?:độ|°)/g).map(x => x.val);
  const dsA = ly_layDonVi(clean, /(-?\d+(?:\.\d+)?)\s*m\/s(?:\^2|²)/g).filter(x => !(mG && Math.abs(x.val - g) < 1e-6 && clean.includes("g = " + x.val)));

  // DẠNG 1: RƠI TỰ DO
  if (clean.includes("rơi tự do") || (clean.includes("thả") && clean.includes("rơi") && !clean.includes("máy bay") && !clean.includes("ngang") && !clean.includes("cơ năng"))) {
    const tRoi = dsT.length ? dsT[0].si : null;
    const hRoi = dsL.length ? dsL[0].si : null;
    const tCuoi = dsT.length >= 2 && clean.includes("cuối") ? dsT[1].si : null;
    let t, h, v;
    if (tRoi) { t = tRoi; h = 0.5 * g * t * t; v = g * t; }
    else if (hRoi) { h = hRoi; t = Math.sqrt(2 * h / g); v = g * t; }
    if (t) {
      let cThem = "";
      if (tCuoi && tCuoi < t) {
        const sCuoi = h - 0.5 * g * Math.pow(t - tCuoi, 2);
        cThem = `<div class="buoc"><strong>Quãng đường rơi trong ${tCuoi} s cuối:</strong> Δs = ½gt² − ½g(t − ${tCuoi})² = <strong>${lamTron(sCuoi)} m</strong></div>`;
      }
      hop.innerHTML = `<span class="badge-dang">DẠNG 3: SỰ RƠI TỰ DO (CHƯƠNG II – BÀI 10)</span>
        <div class="buoc"><strong>Dữ kiện:</strong> g = ${g} m/s² | v₀ = 0</div>
        <div class="ket-luan">• Độ cao thả rơi: h = ½gt² = <strong>${lamTron(h)} m</strong><br>
          • Thời gian rơi: t = <strong>${lamTron(t)} s</strong> | Vận tốc chạm đất: v = g·t = <strong>${lamTron(v)} m/s</strong></div>${cThem}`;
      return;
    }
  }

  // DẠNG 2: NÉM XIÊN
  if (clean.includes("ném xiên") || clean.includes("nhảy xa") || (clean.includes("xiên") && dsV.length >= 1 && dsGoc.length >= 1)) {
    const v0 = dsV[0].si, goc = dsGoc[0], rad = sangRadian(goc);
    const v0x = v0 * Math.cos(rad), v0y = v0 * Math.sin(rad);
    const H = (v0y * v0y) / (2 * g), tLen = v0y / g, tBay = 2 * tLen, L = (v0 * v0 * Math.sin(2 * rad)) / g;
    hop.innerHTML = `<span class="badge-dang">DẠNG 5: CHUYỂN ĐỘNG NÉM XIÊN (CHƯƠNG II – BÀI 12)</span>
      <div class="buoc"><strong>Bước 1:</strong> v₀ = ${lamTron(v0)} m/s, α = ${goc}°, g = ${g} m/s² ⇒ v₀ₓ = ${lamTron(v0x)} m/s ; v₀ᵧ = ${lamTron(v0y)} m/s</div>
      <div class="buoc"><strong>Bước 2:</strong> Tầm cao H = v₀²sin²α/(2g) ≈ <strong>${lamTron(H)} m</strong> | Thời gian lên đỉnh t₁ = <strong>${lamTron(tLen)} s</strong></div>
      <div class="ket-luan"><strong>Kết luận:</strong> Tổng thời gian bay t = <strong>${lamTron(tBay)} s</strong> | Tầm bay xa L = <strong>${lamTron(L)} m</strong></div>`;
    return;
  }

  // DẠNG 3: NÉM NGANG
  if (clean.includes("ném ngang") || (clean.includes("bay ngang") && dsV.length >= 1 && dsL.length >= 1)) {
    const v0 = dsV[0].si, H = dsL[0].si;
    const t = Math.sqrt(2 * H / g), L = v0 * t, vy = g * t, v = Math.hypot(v0, vy);
    hop.innerHTML = `<span class="badge-dang">DẠNG 4: CHUYỂN ĐỘNG NÉM NGANG (CHƯƠNG II – BÀI 12)</span>
      <div class="buoc"><strong>Bước 1:</strong> t = √(2H/g) = √(2·${H}/${g}) ≈ <strong>${lamTron(t)} s</strong></div>
      <div class="buoc"><strong>Bước 2:</strong> Tầm xa L = v₀·t = ${lamTron(v0)}·${lamTron(t)} ≈ <strong>${lamTron(L)} m</strong></div>
      <div class="ket-luan"><strong>Bước 3 (Vận tốc chạm đất):</strong> v = √(v₀² + (gt)²) ≈ <strong>${lamTron(v)} m/s</strong></div>`;
    return;
  }

  // DẠNG 4: CỘNG VẬN TỐC (CA NÔ / TÀU / MÁY BAY)
  if ((clean.includes("xuôi dòng") || clean.includes("ngược dòng") || clean.includes("qua sông") || clean.includes("vận tốc tổng hợp") || clean.includes("so với bờ") || clean.includes("so với mặt đường")) && dsV.length >= 2) {
    const v1 = dsV[0].si, v2 = dsV[1].si;
    let v13, kieu, goc = "";
    if (clean.includes("vuông góc") || clean.includes("qua sông") || clean.includes("ngang")) {
      v13 = Math.hypot(v1, v2); kieu = "Vuông góc (Pythagore)";
      goc = ` (lệch góc ≈ ${lamTron(sangDo(Math.atan2(v2, v1)), 2)}°)`;
    } else if (clean.includes("ngược") || clean.includes("cuối tàu")) {
      v13 = Math.abs(v1 - v2); kieu = "Ngược chiều (|v₁₂ − v₂₃|)";
    } else {
      v13 = v1 + v2; kieu = "Cùng chiều (v₁₂ + v₂₃)";
    }
    hop.innerHTML = `<span class="badge-dang">DẠNG 1: TỔNG HỢP VẬN TỐC (CHƯƠNG II – BÀI 5)</span>
      <div class="buoc"><strong>Quy đổi SI:</strong> v₁₂ = ${lamTron(v1)} m/s ; v₂₃ = ${lamTron(v2)} m/s → <strong>${kieu}</strong></div>
      <div class="ket-luan"><strong>Kết quả:</strong> v₁₃ ≈ <strong>${lamTron(v13)} m/s</strong> (${lamTron(v13 * 3.6)} km/h)${goc}</div>`;
    return;
  }

  // DẠNG 5: LÒ XO (ĐỊNH LUẬT HOOKE)
  if (clean.includes("lò xo") || clean.includes("độ cứng") || clean.includes("đàn hồi")) {
    const mK = clean.match(/(\d+(?:\.\d+)?)\s*n\/m/);
    const k = mK ? parseFloat(mK[1]) : null;
    const F = dsF.length ? dsF[0].si : (dsM.length ? dsM[0].si * g : null);
    const dl = dsL.length ? dsL[0].si : null;
    if (k && F) {
      const res = F / k;
      hop.innerHTML = `<span class="badge-dang">DẠNG 16: ĐỊNH LUẬT HOOKE – LÒ XO (CHƯƠNG VII – BÀI 33)</span>
        <div class="buoc"><strong>Bước 1:</strong> Lực kéo/trọng lượng F = ${lamTron(F)} N ; độ cứng k = ${k} N/m</div>
        <div class="ket-luan"><strong>Bước 2:</strong> |Δl| = F / k = ${lamTron(F)} / ${k} = <strong>${lamTron(res, 5)} m = ${lamTron(res * 100, 2)} cm</strong></div>`;
      return;
    } else if (F && dl) {
      hop.innerHTML = `<span class="badge-dang">DẠNG 16: ĐỊNH LUẬT HOOKE – TÌM ĐỘ CỨNG k</span>
        <div class="ket-luan">k = F / |Δl| = ${lamTron(F)} / ${lamTron(dl, 5)} = <strong>${lamTron(F / dl)} N/m</strong></div>`;
      return;
    } else if (k && dl) {
      hop.innerHTML = `<span class="badge-dang">DẠNG 16: ĐỊNH LUẬT HOOKE – LỰC ĐÀN HỒI</span>
        <div class="ket-luan">F_đh = k·|Δl| = ${k}·${lamTron(dl, 5)} = <strong>${lamTron(k * dl)} N</strong></div>`;
      return;
    }
  }

  // DẠNG 6: ÁP SUẤT CHẤT LỎNG
  if (clean.includes("áp suất") && (clean.includes("độ sâu") || clean.includes("nước") || clean.includes("chất lỏng"))) {
    const mRho = clean.match(/(\d+(?:\.\d+)?)\s*kg\/m/);
    const rho = mRho ? parseFloat(mRho[1]) : 1000;
    const h = dsL.length ? dsL[0].si : null;
    if (h !== null) {
      const dp = rho * g * h, p0 = 101325;
      hop.innerHTML = `<span class="badge-dang">DẠNG 16: ÁP SUẤT CHẤT LỎNG (CHƯƠNG VII – BÀI 34)</span>
        <div class="buoc"><strong>Dữ kiện:</strong> ρ = ${rho} kg/m³, h = ${h} m, g = ${g} m/s²</div>
        <div class="buoc">• Áp suất chất lỏng: Δp = ρ·g·h = <strong>${lamTron(dp)} Pa</strong> (${lamTron(dp / 1000)} kPa)</div>
        <div class="ket-luan">• Áp suất tuyệt đối (p₀ = 101 325 Pa): p = p₀ + ρ·g·h = <strong>${lamTron(p0 + dp)} Pa</strong> (≈ ${lamTron((p0 + dp) / p0, 2)} atm)</div>`;
      return;
    }
  }

  // DẠNG 7: CHUYỂN ĐỘNG TRÒN ĐỀU
  if (clean.includes("tròn đều") || clean.includes("hướng tâm") || clean.includes("bán kính quỹ đạo")) {
    const r = dsL.length ? dsL[0].si : null, m = dsM.length ? dsM[0].si : null;
    const v = dsV.length ? dsV[0].si : null;
    const mW = clean.match(/(\d+(?:\.\d+)?)\s*rad\/s/), mHz = clean.match(/(\d+(?:\.\d+)?)\s*(?:hz|vòng\/s)/);
    if (r) {
      let w, vd, T, f;
      if (v) { vd = v; w = vd / r; T = 2 * Math.PI / w; f = 1 / T; }
      else if (mW) { w = parseFloat(mW[1]); vd = w * r; T = 2 * Math.PI / w; f = 1 / T; }
      else if (mHz) { f = parseFloat(mHz[1]); T = 1 / f; w = 2 * Math.PI * f; vd = w * r; }
      else if (dsT.length) { T = dsT[0].si; f = 1 / T; w = 2 * Math.PI / T; vd = w * r; }
      if (w) {
        const aht = w * w * r;
        hop.innerHTML = `<span class="badge-dang">DẠNG 15: CHUYỂN ĐỘNG TRÒN ĐỀU (CHƯƠNG VI)</span>
          <div class="buoc"><strong>Dữ kiện:</strong> r = ${r} m ${m ? `| m = ${m} kg` : ""}<br>
            • ω = <strong>${lamTron(w)} rad/s</strong> | v = <strong>${lamTron(vd)} m/s</strong> | T = <strong>${lamTron(T)} s</strong> | f = <strong>${lamTron(f)} Hz</strong></div>
          <div class="ket-luan">• Gia tốc hướng tâm: a_ht = v²/r = <strong>${lamTron(aht)} m/s²</strong>${m ? `<br>• Lực hướng tâm: F_ht = m·a_ht = <strong>${lamTron(m * aht)} N</strong>` : ""}</div>`;
        return;
      }
    }
  }

  // DẠNG 8: VA CHẠM MỀM / BẢO TOÀN ĐỘNG LƯỢNG
  if ((clean.includes("va chạm") || clean.includes("dính vào") || clean.includes("động lượng")) && dsM.length >= 2) {
    const m1 = dsM[0].si, m2 = dsM[1].si;
    const v1 = dsV.length >= 1 ? dsV[0].si : 0;
    const v2 = dsV.length >= 2 ? (clean.includes("ngược chiều") ? -Math.abs(dsV[1].si) : dsV[1].si) : 0;
    const v = (m1 * v1 + m2 * v2) / (m1 + m2);
    hop.innerHTML = `<span class="badge-dang">DẠNG 14: BẢO TOÀN ĐỘNG LƯỢNG – VA CHẠM MỀM (CHƯƠNG V)</span>
      <div class="buoc"><strong>Bước 1:</strong> m₁ = ${m1} kg, v₁ = ${lamTron(v1)} m/s | m₂ = ${m2} kg, v₂ = ${lamTron(v2)} m/s</div>
      <div class="buoc"><strong>Bước 2:</strong> m₁v₁ + m₂v₂ = (m₁ + m₂)v</div>
      <div class="ket-luan"><strong>Kết luận:</strong> Vận tốc chung sau va chạm v = <strong>${lamTron(v)} m/s</strong></div>`;
    return;
  }

  // DẠNG 9: MOMENT LỰC / BẬP BÊNH
  if (clean.includes("bập bênh") || clean.includes("moment") || clean.includes("đòn bẩy") || clean.includes("cánh tay đòn")) {
    if (dsF.length >= 2 && dsL.length >= 1) {
      const f1 = dsF[0].si, f2 = dsF[1].si, d1 = dsL[0].si, d2 = (f1 * d1) / f2;
      hop.innerHTML = `<span class="badge-dang">DẠNG 9: QUY TẮC MOMENT LỰC (CHƯƠNG III – BÀI 21)</span>
        <div class="buoc"><strong>Áp dụng F₁·d₁ = F₂·d₂:</strong> ${f1} · ${d1} = ${f2} · d₂</div>
        <div class="ket-luan"><strong>Kết luận:</strong> Cánh tay đòn cần tìm d₂ = (${f1}·${d1})/${f2} = <strong>${lamTron(d2)} m</strong></div>`;
      return;
    } else if (dsF.length >= 1 && dsL.length >= 1) {
      hop.innerHTML = `<span class="badge-dang">DẠNG 9: MOMENT LỰC (M = F · d)</span>
        <div class="ket-luan">M = ${dsF[0].si} · ${dsL[0].si} = <strong>${lamTron(dsF[0].si * dsL[0].si)} N.m</strong></div>`;
      return;
    }
  }

  // DẠNG 10: TRƯỢT TRÊN MẶT PHẲNG NGHIÊNG CÓ MA SÁT
  if ((clean.includes("nghiêng") || clean.includes("dốc")) && clean.includes("ma sát") && dsGoc.length >= 1) {
    const alpha = dsGoc[0], mMu = clean.match(/(?:ma sát|μ)[^0-9]{0,20}(\d+(?:\.\d+)?)/);
    const mu = mMu ? parseFloat(mMu[1]) : 0, rad = sangRadian(alpha);
    const a = g * (Math.sin(rad) - mu * Math.cos(rad));
    const L = dsL.length ? dsL[0].si : null;
    const tStr = (L && a > 0) ? `<br>• Thời gian trượt hết dốc dài ${L} m: t = √(2L/a) ≈ <strong>${lamTron(Math.sqrt(2 * L / a))} s</strong>` : "";
    hop.innerHTML = `<span class="badge-dang">DẠNG 7: TRƯỢT TRÊN MẶT PHẲNG NGHIÊNG (CHƯƠNG III – BÀI 20)</span>
      <div class="buoc"><strong>Công thức ĐL 2 Newton:</strong> a = g(sin α − μ·cos α) = ${g}·(sin ${alpha}° − ${mu}·cos ${alpha}°)</div>
      <div class="ket-luan"><strong>Kết luận:</strong> Gia tốc a ≈ <strong>${lamTron(a)} m/s²</strong>${tStr}</div>`;
    return;
  }

  // DẠNG 11: MA SÁT TRÊN MẶT NGANG
  if (clean.includes("ma sát") && dsM.length >= 1) {
    const m = dsM[0].si, mMu = clean.match(/(?:hệ số ma sát|μ)[^0-9]{0,25}(\d+(?:\.\d+)?)/);
    if (mMu && dsF.length >= 1) {
      const mu = parseFloat(mMu[1]), F = dsF[0].si, Fms = mu * m * g, a = (F - Fms) / m;
      hop.innerHTML = `<span class="badge-dang">DẠNG 6: ĐỘNG LỰC HỌC MẶT NGANG CÓ MA SÁT (BÀI 20)</span>
        <div class="buoc"><strong>Bước 1:</strong> N = P = mg = ${lamTron(m * g)} N ⇒ F_ms = μ·N = ${mu}·${lamTron(m * g)} = <strong>${lamTron(Fms)} N</strong></div>
        <div class="ket-luan"><strong>Bước 2 (ĐL 2 Newton):</strong> a = (F − F_ms)/m = (${F} − ${lamTron(Fms)})/${m} = <strong>${lamTron(a)} m/s²</strong></div>`;
      return;
    }
  }

  // DẠNG 12: ĐỘNG NĂNG, THẾ NĂNG & BẢO TOÀN CƠ NĂNG
  if ((clean.includes("động năng") || clean.includes("thế năng") || clean.includes("cơ năng")) && dsM.length >= 1) {
    const m = dsM[0].si, v1 = dsV.length ? dsV[0].si : 0, h1 = dsL.length ? dsL[0].si : 0;
    const wd = 0.5 * m * v1 * v1, wt = m * g * h1, W = wd + wt;
    const vMax = Math.sqrt(2 * W / m), hMax = W / (m * g);
    hop.innerHTML = `<span class="badge-dang">DẠNG 12: ĐỘNG NĂNG, THẾ NĂNG & CƠ NĂNG (CHƯƠNG IV)</span>
      <div class="buoc"><strong>Dữ kiện SI:</strong> m = ${m} kg | v = ${lamTron(v1)} m/s | h = ${h1} m | g = ${g} m/s²<br>
        • W_đ = ½mv² = <strong>${lamTron(wd)} J</strong> | W_t = mgh = <strong>${lamTron(wt)} J</strong></div>
      <div class="ket-luan">• Cơ năng W = <strong>${lamTron(W)} J</strong><br>
        • Vận tốc lúc chạm đất (h = 0): v = √(2W/m) ≈ <strong>${lamTron(vMax)} m/s</strong> | Độ cao cực đại: h_max = <strong>${lamTron(hMax)} m</strong></div>`;
    return;
  }

  // DẠNG 13: CÔNG & CÔNG SUẤT
  if (clean.includes("công suất") || clean.includes("tính công") || clean.includes("kéo thùng") || clean.includes("nâng ô tô")) {
    const F = dsF.length ? dsF[0].si : (dsM.length ? dsM[0].si * g : null);
    const d = dsL.length ? dsL[0].si : null, goc = dsGoc.length ? dsGoc[0] : 0, t = dsT.length ? dsT[0].si : null;
    if (F && d) {
      const A = F * d * Math.cos(sangRadian(goc));
      const pStr = t ? `<br>• Công suất trung bình: 𝒫 = A/t = ${lamTron(A)}/${t} = <strong>${lamTron(A / t)} W</strong> (${lamTron(A / t / 1000)} kW)` : "";
      hop.innerHTML = `<span class="badge-dang">DẠNG 10–11: CÔNG & CÔNG SUẤT (CHƯƠNG IV)</span>
        <div class="buoc"><strong>Bước 1:</strong> Lực F = ${lamTron(F)} N | Quãng đường d = ${d} m | Góc α = ${goc}°</div>
        <div class="ket-luan">• Công thực hiện: A = F·d·cos α = <strong>${lamTron(A)} J</strong> (${lamTron(A / 1000)} kJ)${pStr}</div>`;
      return;
    }
  }

  // DẠNG 14: CHUYỂN ĐỘNG THẲNG BIẾN ĐỔI ĐỀU (TĂNG TỐC / HÃM PHANH DỪNG LẠI)
  if (dsV.length >= 1 && (clean.includes("gia tốc") || clean.includes("chậm dần") || clean.includes("nhanh dần") || clean.includes("dừng lại") || clean.includes("hãm phanh"))) {
    const v0 = dsV[0].si;
    const vt = dsV.length >= 2 ? dsV[1].si : (clean.includes("dừng") ? 0 : null);
    const t = dsT.length ? dsT[0].si : null, s = dsL.length ? dsL[0].si : null;
    if (vt !== null && s) {
      const a = (vt * vt - v0 * v0) / (2 * s), tDung = (vt - v0) / a;
      hop.innerHTML = `<span class="badge-dang">DẠNG 2: CHUYỂN ĐỘNG THẲNG BIẾN ĐỔI ĐỀU (CHƯƠNG II)</span>
        <div class="buoc"><strong>Bước 1 (Hệ thức độc lập v_t² − v₀² = 2as):</strong><br>
          a = (${lamTron(vt)}² − ${lamTron(v0)}²) / (2·${s}) = <strong>${lamTron(a)} m/s²</strong></div>
        <div class="ket-luan"><strong>Bước 2 (Thời gian):</strong> t = (v_t − v₀)/a = <strong>${lamTron(tDung)} s</strong></div>`;
      return;
    } else if (vt !== null && t) {
      const a = (vt - v0) / t, sDi = ((v0 + vt) / 2) * t;
      hop.innerHTML = `<span class="badge-dang">DẠNG 2: CHUYỂN ĐỘNG THẲNG BIẾN ĐỔI ĐỀU (CHƯƠNG II)</span>
        <div class="buoc"><strong>Bước 1:</strong> a = (v_t − v₀)/t = (${lamTron(vt)} − ${lamTron(v0)})/${t} = <strong>${lamTron(a)} m/s²</strong></div>
        <div class="ket-luan"><strong>Bước 2:</strong> Quãng đường đi được d = v₀t + ½at² = <strong>${lamTron(sDi)} m</strong></div>`;
      return;
    }
  }

  // DẠNG 15: LỰC ĐẨY ARCHIMEDES
  if (clean.includes("archimedes") || clean.includes("ác-si-mét") || clean.includes("lực đẩy")) {
    const mRho = clean.match(/(\d+(?:\.\d+)?)\s*kg\/m/), mV = clean.match(/(\d+(?:\.\d+)?)\s*m(?:\^3|³)/);
    if (mV) {
      const rho = mRho ? parseFloat(mRho[1]) : 1000, V = parseFloat(mV[1]);
      hop.innerHTML = `<span class="badge-dang">DẠNG 8: LỰC ĐẨY ARCHIMEDES (CHƯƠNG III – BÀI 19)</span>
        <div class="ket-luan">F_A = ρ·g·V = ${rho}·${g}·${V} = <strong>${lamTron(rho * g * V)} N</strong></div>`;
      return;
    }
  }

  // DẠNG 16: HIỆU SUẤT
  if (clean.includes("hiệu suất")) {
    const nums = (clean.match(/\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length >= 2) {
      const ci = Math.min(nums[0], nums[1]), tp = Math.max(nums[0], nums[1]);
      hop.innerHTML = `<span class="badge-dang">DẠNG 13: HIỆU SUẤT (CHƯƠNG IV – BÀI 27)</span>
        <div class="ket-luan">H = (${ci} / ${tp}) × 100% = <strong>${lamTron(ci / tp * 100, 2)}%</strong></div>`;
      return;
    }
  }

  hop.innerHTML = `<strong>Chưa nhận diện đủ dữ kiện của đề Vật lí này.</strong><br>
    Mẹo: Nhớ ghi rõ đơn vị sau các con số (như <em>m/s, km/h, kg, g, N, m, cm, s, độ</em>) hoặc bấm thử 14 nút đề mẫu ở trên để xem cách viết chuẩn nhé!`;
}
