/* ==========================================================
   SCRIPT ĐIỀU KHIỂN WEBSITE QUÀ TẶNG 6 TRANG LỘC - THUY NGUYEN
   ========================================================== */

const MEMORIES = [
  {
    img: "assets/images/memory-01.jpg",
    tag: "Kỷ niệm 01 • Đồng Quê Việt",
    title: "Tranh Khảm Ốc Đồng Quê – Cây Đa, Bến Nước, Sân Đình",
    desc: "Bức tranh đồng quê Việt Nam khảm ốc đỏ lấp lánh trên nền gỗ quý, tái hiện khung cảnh làng quê yên bình với cây đa cổ thụ, bến nước, con đò và nhịp sống thanh thản của người dân quê."
  },
  {
    img: "assets/images/memory-02.jpg",
    tag: "Kỷ niệm 02 • Sơn Thủy Hữu Tình",
    title: "Tranh Khảm Ốc Phong Cảnh Sơn Thủy",
    desc: "Núi non trùng điệp, nhịp cầu đá cong cong và dòng suối hiền hòa được khảm tỉ mỉ bằng vỏ ốc xà cừ tự nhiên, mang lại cảm giác thư thái, cát tường cho không gian sống."
  },
  {
    img: "assets/images/memory-03.jpg",
    tag: "Kỷ niệm 03 • Tứ Quý Bốn Mùa",
    title: "Bộ Tranh Tứ Quý Khảm Ốc (Tùng – Cúc – Trúc – Mai)",
    desc: "Bốn mùa Xuân – Hạ – Thu – Đông hội tụ hài hòa, tượng trưng cho khí chất thanh cao, sự bình an, thịnh vượng và phúc lộc viên mãn quanh năm."
  },
  {
    img: "assets/images/memory-04.jpg",
    tag: "Kỷ niệm 04 • Thư Pháp & Mỹ Nghệ",
    title: "Bộ Tứ Quý Thư Pháp Khảm Ốc Tinh Xảo",
    desc: "Sự kết hợp tinh tế giữa những vần thơ thư pháp cổ điển và nghệ thuật khảm trai truyền thống, tôn vinh chiều sâu văn hóa và nét trang nhã của ngôi nhà Việt."
  },
  {
    img: "assets/images/memory-05.jpg",
    tag: "Kỷ niệm 05 • Dấu Ấn Đồ Gỗ Oánh Thúy",
    title: "Tranh Khảm Ốc Tùng Hạc Diên Niên – Chuyên Mỹ",
    desc: "Tác phẩm Tùng Hạc tượng trưng cho sức khỏe dồi dào, trường thọ và sự gắn kết bền lâu — niềm tự hào nghề truyền thống của Đồ Gỗ Oánh Thúy tại làng nghề Đồng Vinh, Chuyên Mỹ, Phú Xuyên, Hà Nội."
  },
  {
    img: "assets/images/memory-06.jpg",
    tag: "Kỷ niệm 06 • Đạo Lý Uống Nước Nhớ Nguồn",
    title: "Tranh Khảm Ốc Vinh Quy Bái Tổ",
    desc: "Khắc họa đoàn rước trạng nguyên trở về bái tạ tổ tiên và quê hương, lưu giữ trọn vẹn truyền thống hiếu học và lòng biết ơn cội nguồn của dân tộc."
  },
  {
    img: "assets/images/memory-07.jpg",
    tag: "Kỷ niệm 07 • Bàn Tay Tài Hoa",
    title: "Vinh Quy Bái Tổ Khảm Ốc Đỏ Siêu Kỹ",
    desc: "Từng chi tiết nhỏ nhất đều được cắt tỉa và khảm ghép công phu, phản chiếu ánh ngũ sắc rực rỡ và tâm huyết bền bỉ của người giữ lửa nghề."
  },
  {
    img: "assets/images/memory-08.jpg",
    tag: "Kỷ niệm 08 • Bách Phúc An Lành",
    title: "Tranh Chữ Phúc (Bách Phúc) Khảm Ốc",
    desc: "Chữ Phúc lớn ở trung tâm được bao quanh bởi trăm chữ Phúc nhỏ, gửi gắm lời chúc gia đạo bình an, con cháu sum vầy, vạn sự cát tường như ý."
  },
  {
    img: "assets/images/memory-09.jpg",
    tag: "Kỷ niệm 09 • Hồn Quê Ấm Áp",
    title: "Tuyệt Phẩm Đồng Quê Khảm Ốc Xà Cừ",
    desc: "Ánh sáng tự nhiên của vỏ ốc đỏ hòa cùng vân gỗ trầm ấm, mang hơi thở quê hương mộc mạc mà sang trọng vào từng mái ấm."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const TOTAL_PAGES = 6;
  let currentPage = 1;
  let currentFontSize = 16;
  let currentModalIndex = 0;
  let isMusicPlaying = false;

  const welcomeOverlay = document.getElementById("welcomeOverlay");
  const openGiftBtn = document.getElementById("openGiftBtn");
  const bgMusic = document.getElementById("bgMusic");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicLabel = musicToggleBtn.querySelector(".music-label");
  const fontDecBtn = document.getElementById("fontDecBtn");
  const fontIncBtn = document.getElementById("fontIncBtn");
  const navPills = document.querySelectorAll(".nav-pill");
  const giftPages = document.querySelectorAll(".gift-page");
  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const pageIndicator = document.getElementById("pageIndicator");
  const replayGiftBtn = document.getElementById("replayGiftBtn");

  // Modal elements
  const memoryGrid = document.getElementById("memoryGrid");
  const memoryModal = document.getElementById("memoryModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImg = document.getElementById("modalImg");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");

  // Gentle Web Audio fallback if browser blocks or fails MP3
  let fallbackCtx = null;
  let fallbackInterval = null;

  function startFallbackMelody() {
    if (fallbackInterval) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      fallbackCtx = new AudioCtx();
      const notes = [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 349.23];
      let step = 0;
      const playNote = () => {
        if (!fallbackCtx || fallbackCtx.state === "closed") return;
        const osc = fallbackCtx.createOscillator();
        const gain = fallbackCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = notes[step % notes.length];
        gain.gain.setValueAtTime(0.001, fallbackCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.06, fallbackCtx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, fallbackCtx.currentTime + 1.1);
        osc.connect(gain);
        gain.connect(fallbackCtx.destination);
        osc.start();
        osc.stop(fallbackCtx.currentTime + 1.15);
        step++;
      };
      playNote();
      fallbackInterval = setInterval(playNote, 1200);
    } catch (_) {
      // Ignore if audio context unavailable
    }
  }

  function stopFallbackMelody() {
    if (fallbackInterval) {
      clearInterval(fallbackInterval);
      fallbackInterval = null;
    }
    if (fallbackCtx && fallbackCtx.state !== "closed") {
      fallbackCtx.close().catch(() => {});
      fallbackCtx = null;
    }
  }

  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    musicToggleBtn.classList.toggle("playing", playing);
    musicLabel.textContent = playing ? "Nhạc: Đang phát" : "Nhạc: Tắt";
  }

  async function playMusic() {
    bgMusic.volume = 0.55;
    try {
      await bgMusic.play();
      stopFallbackMelody();
      updateMusicUI(true);
    } catch (_) {
      startFallbackMelody();
      updateMusicUI(true);
    }
  }

  function pauseMusic() {
    bgMusic.pause();
    stopFallbackMelody();
    updateMusicUI(false);
  }

  // Open gift overlay
  openGiftBtn.addEventListener("click", () => {
    welcomeOverlay.classList.add("hidden");
    playMusic();
  });

  musicToggleBtn.addEventListener("click", () => {
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });

  // Font size controls (A- / A+)
  function applyFontSize(size) {
    currentFontSize = Math.min(22, Math.max(13, size));
    document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);
  }

  fontDecBtn.addEventListener("click", () => applyFontSize(currentFontSize - 1));
  fontIncBtn.addEventListener("click", () => applyFontSize(currentFontSize + 1));

  // Page switching (6 Trang Lộc)
  function goToPage(pageNum) {
    if (pageNum < 1 || pageNum > TOTAL_PAGES) return;
    currentPage = pageNum;

    giftPages.forEach((sec) => {
      sec.classList.toggle("active", Number(sec.dataset.page) === currentPage);
    });

    navPills.forEach((pill) => {
      const active = Number(pill.dataset.page) === currentPage;
      pill.classList.toggle("active", active);
      if (active) {
        pill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });

    pageIndicator.textContent = `Trang ${currentPage} / ${TOTAL_PAGES}`;
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === TOTAL_PAGES;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navPills.forEach((pill) => {
    pill.addEventListener("click", () => goToPage(Number(pill.dataset.page)));
  });

  prevPageBtn.addEventListener("click", () => goToPage(currentPage - 1));
  nextPageBtn.addEventListener("click", () => goToPage(currentPage + 1));
  if (replayGiftBtn) {
    replayGiftBtn.addEventListener("click", () => goToPage(1));
  }

  // Render 9 memory cards on Page 4
  MEMORIES.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.setAttribute("aria-label", `Xem chi tiết ${item.title}`);
    card.innerHTML = `
      <div class="memory-thumb-wrap">
        <img src="${item.img}" alt="${item.title}" class="memory-thumb" loading="lazy" />
      </div>
      <div class="memory-meta">
        <span class="memory-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    card.addEventListener("click", () => openModal(index));
    memoryGrid.appendChild(card);
  });

  function renderModal(index) {
    currentModalIndex = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[currentModalIndex];
    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
  }

  function openModal(index) {
    renderModal(index);
    memoryModal.classList.add("open");
    memoryModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    memoryModal.classList.remove("open");
    memoryModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  modalPrevBtn.addEventListener("click", () => renderModal(currentModalIndex - 1));
  modalNextBtn.addEventListener("click", () => renderModal(currentModalIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!memoryModal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(currentModalIndex - 1);
    if (e.key === "ArrowRight") renderModal(currentModalIndex + 1);
  });

  // Initialize Page 1 state
  goToPage(1);
});
