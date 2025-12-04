// ==== CÁC LỜI NHẮN TƯƠNG ỨNG VỚI MỖI VÌ SAO ====
// Bạn sửa nội dung ở đây cho hợp với crush nhé ❤️
const starMessages = [
  `Chúc m tuổi mới thật nhiều niềm vui, nhiều may mắn và luôn được bao quanh bởi những điều tốt đẹp nhất. 
  Mong những ước mơ của m sẽ dần trở thành hiện thực. 🥳`,
  `Chúc m một sinh nhật tràn đầy yêu thương. 
  Hy vọng mỗi ngày với m đều là một ngày hạnh phúc như mấy bữa nay đó, được làm điều mình thích và ở bên những người m yêu quý nha. 😊`,
  `Nụ cười của m làm mọi thứ nhẹ nhàng hơn rất nhiều đó 😊`,
  `M luôn cố gắng hết mình, dù đôi khi chính m không nhận ra điều đó. T thấy hết mà 💪`,
  `M nói chuyện rất dễ thương, có những câu t nhớ hoài luôn đó ✨`,
  `Chỉ cần biết hôm nay m ổn là t thấy ngày của t cũng tốt lên rồi 💫`,
  `M lúc nào cũng mang năng lượng tích cực rất riêng, nhìn là thấy vui rồi 😬`,
  `M hay làm t bất ngờ bằng những điều nhỏ nhỏ mà dễ thương kinh khủng ✨`,
  `M có kiểu nói chuyện khiến người khác thoải mái — t cũng vậy 🎋`,
  `M nói chuyện chia sẻ thật lòng — t quý điều đó lắm. 😎`,
  `Sao m bình thường như IU hay Yoona vậy mà t thấy m vẫn dễ thương dữ vậy nhỉ ?? 🤨`,
  `Chúc m một tuổi mới thật nhiều niềm vui, luôn được là chính mình, làm những điều m yêu thích.
  Và… nếu được, mong là trong những điều cậu thích
  sẽ có cả món quà này nữa nha ⛷️`,
  `Chúc m tuổi mới bớt mệt, bớt lo… và bớt gặp người xàm xí. À mà trừ t 🫥`,
  `Happy birthday m 🥳 Mong m luôn vui… và nếu buồn thì gọi t, t không giỏi gì nhưng giỏi ngáo để m cười 😆`,
  `Chúc m tuổi mới nhẹ nhàng như não t sau 10 giờ tối 😵‍💫😴`,
  `Sinh nhật m nè 🎉 Chúc m luôn xinh, luôn vui, và luôn biết rằng t ở đây… hơi ngáo nhưng bệnh này không lây đâu nhé 🤐`,
  `T nghi m có siêu năng lực, cứ up hình là xinh điên mất thôi 😵‍💫`,
  `Chúc m một tuổi mới thiệt xịn ✨ Nếu có gì không vui… thì đổ thừa cho t, để t sửa bằng cách làm m cười 😆`,
  `Chúc m tuổi mới phát triển như cây xương rồng… ít cần nắng vẫn sống khỏe 🎋`,
  `Chúc mừng sinh nhật nha 🥳 
  Chúc m mỗi lần soi gương đều giật mình vì: “Ủa sao nay mình đẹp dữ ta??” 😳`,
  `Chúc m càng lớn càng đẹp… để t còn đỡ bị “đơ toàn tập” mỗi lần nhìn m 😵‍💫`,
  `Ủa trên mặt m dính gì kìa, soi gương đi, nhìn là thấy chưa? Sự xinh đẹp đó 😏`,
  `Hôm nay m đừng cười nhiều nha… Cười là ông trời cũng thấy tức đấy, vì đã xinhh mà còn cười nữa là tỏa nắng hơn ổng rồi đó 😤`,
  `Chúc m hôm nay chỉ nhận năng lượng tốt, còn năng lượng xấu thì cứ gửi t giữ giùm hết nha hehe`,
  `Ê m ơi… ai cho m xinh dữ vậy? Xin cái giấy phép xinh coi 😳`,
  `Mặc dù t không rành toán… nhưng t biết m xinh hơn 100% người t gặp hôm nay 😌`,
  `M thử bớt xinh lại một xíu được không? T đứng gần m t thấy mình biến mất luôn 😭`,
  `M thử bớt xinh lại một xíu được không? Trong điện thoại t có hình m, nên cả ngày điện thoại cứ nóng như lửa đốt 🫠`,
  `M mà xinh thêm chút nữa chắc t phải đeo kính râm khi nói chuyện quá 😵‍💫`,
  `Ê m, t phát hiện bí mật rồi… cái “xinh” 🌸 của m là hàng real 100%, không phải filter 🧐`,
  `Nếu m không xinh thì không ai xinh nữa đâu, t nói thiệt 😤`,
  `M nhìn ai cũng hiền, kiểu ánh mắt làm người ta thấy ấm á. 🏵️`,
  `Ánh mắt m có độ thân thiện cao, nhìn vào dễ bị cuốn lắm 🌼`,
  `M giống kiểu hoa hướng dương ấy, không phải do m xinh… mà do người ta nhìn là thấy dễ chịu. 🌻`,
  `M không cần make up nhiều, m vẫn có chế độ “auto đẹp” đó, không tắt được đâu 😭`,
  `Đáng lẽ bây giờ Hàn Quốc là mùa xuân chứ nhỉ, vì có m ở bên tỏ nắng rồi mà ta 🧐`
];

// ==== LẤY CÁC PHẦN TỬ HTML ====
const messagePanel = document.getElementById("message-panel");
const messageText = document.getElementById("message-text");
const closeMessageBtn = document.getElementById("close-message");

const randomStarBtn = document.getElementById("random-star-btn");
const toggleMusicBtn = document.getElementById("toggle-music-btn");
const bgMusic = document.getElementById("bg-music");

const starsWrapper = document.querySelector(".stars-wrapper");

let specialStars = [];
let isFullScreen = false;

// ==== TẠO SAO ĐẶC BIỆT NGẪU NHIÊN (5 cánh), SỐ LƯỢNG = starMessages.length ====
function createSpecialStars() {
  for (let i = 0; i < starMessages.length; i++) {
    const star = document.createElement("button");
    star.className = "star special-star";
    star.dataset.id = i.toString();

    // random vị trí trong không gian quay
    // dùng khoảng 10% - 90% để tránh sát mép
    const top = 10 + Math.random() * 80; // 10 - 90%
    const left = 10 + Math.random() * 80; // 10 - 90%

    star.style.top = `${top}%`;
    star.style.left = `${left}%`;

    // lắng nghe click
    star.addEventListener("click", () => {
      const text =
        starMessages[i] || "Một vì sao bí mật mà tớ vẫn chưa viết gì vào…";
      messageText.textContent = text;
      messagePanel.classList.remove("hidden");
      playMusicClick();
      fullScreen();
    });

    starsWrapper.appendChild(star);
    specialStars.push(star);
  }
}

// Gọi tạo sao đặc biệt
createSpecialStars();

// Đóng hộp message
closeMessageBtn.addEventListener("click", () => {
  messagePanel.classList.add("hidden");
});

// Đóng khi click ra ngoài phần message-content
messagePanel.addEventListener("click", (e) => {
  if (e.target === messagePanel) {
    messagePanel.classList.add("hidden");
  }
});

// ==== RANDOM KHÔNG TRÙNG LẶP ====
let availableIndexes = [];

// Reset danh sách index khi hết hoặc khi khởi chạy
function resetAvailableIndexes() {
  availableIndexes = Array.from(specialStars.keys()); 
}

// Lần đầu tiên tạo danh sách
resetAvailableIndexes();

randomStarBtn.addEventListener("click", () => {
  if (specialStars.length === 0) return;

  // Nếu danh sách random đã hết → tạo mới
  if (availableIndexes.length === 0) {
    resetAvailableIndexes();
  }

  // Random 1 index trong danh sách chưa dùng
  const randPos = Math.floor(Math.random() * availableIndexes.length);
  const realIndex = availableIndexes[randPos];

  // Lấy sao tương ứng
  const star = specialStars[realIndex];
  const id = parseInt(star.dataset.id, 10);
  const text = starMessages[id] || "Một vì sao bí mật mà tớ vẫn chưa viết gì vào…";

  // Hiện lời nhắn
  messageText.textContent = text;
  messagePanel.classList.remove("hidden");

  // Animation cho sao được chọn
  star.animate(
    [
      { transform: "scale(1)", filter: "brightness(1)" },
      { transform: "scale(1.5)", filter: "brightness(1.3)" },
      { transform: "scale(1)", filter: "brightness(1)" }
    ],
    { duration: 600, easing: "ease-out" }
  );

  // Xóa index đã random ra khỏi list
  availableIndexes.splice(randPos, 1);
  playMusicClick();
  fullScreen();
});

// ==== NHẠC NỀN ====
let isMusicPlaying = false;
let isMusicPlayingByClick = false;

toggleMusicBtn.addEventListener("click", () => {
  // Nếu bạn chưa set src cho audio thì thôi, không làm gì
  const source = bgMusic.querySelector("source");
  if (!source || !source.getAttribute("src")) {
    alert(
      "Bạn hãy thêm file nhạc vào thẻ <audio> trong index.html trước nhé 🎵"
    );
    return;
  }

  if (!isMusicPlaying) {
    bgMusic
      .play()
      .then(() => {
        isMusicPlaying = true;
        toggleMusicBtn.textContent = "Tắt nhạc 🔇";
      })
      .catch(() => {
        alert(
          "Trình duyệt chặn autoplay. Bạn hãy thử bấm lại nút sau khi tương tác với trang nhé!"
        );
      });
  } else {
    bgMusic.pause();
    isMusicPlaying = false;
    toggleMusicBtn.textContent = "Bật nhạc 🎵";
  }
});

function playMusicClick() {
  if (!isMusicPlaying && !isMusicPlayingByClick) {
    bgMusic
      .play()
      .then(() => {
        isMusicPlaying = true;
        isMusicPlayingByClick = true;
        toggleMusicBtn.textContent = "Tắt nhạc 🔇";
      })
      .catch(() => {
        alert(
          "Trình duyệt chặn autoplay. Bạn hãy thử bấm lại nút sau khi tương tác với trang nhé!"
        );
      });
  }
}

// ==== TẠO THÊM NHIỀU SAO NHỎ NGẪU NHIÊN ====
function createRandomTinyStars(count) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.classList.add("tiny-star");

    const left = Math.random() * 100; // %
    const top = Math.random() * 100; // %

    star.style.left = `${left}%`;
    star.style.top = `${top}%`;
    star.style.animationDuration = `${3 + Math.random() * 4}s`;
    star.style.animationDelay = `${Math.random() * 4}s`;

    starsWrapper.appendChild(star);
  }
}

// Gọi tạo ~120 sao nhỏ
createRandomTinyStars(1200);

// ==== SAO BĂNG ====
function createShootingStar() {
  const shootingStar = document.createElement("div");
  shootingStar.classList.add("shooting-star");

  // Vị trí bắt đầu ngẫu nhiên ở nửa trên không gian
  const startTop = Math.random() * 40; // 0 - 40%
  const startLeft = Math.random() * 60; // 0 - 60%

  shootingStar.style.top = `${startTop}%`;
  shootingStar.style.left = `${startLeft}%`;

  starsWrapper.appendChild(shootingStar);

  shootingStar.addEventListener("animationend", () => {
    shootingStar.remove();
  });
}

// Tạo sao băng theo chu kỳ ngẫu nhiên
function startShootingStars() {
  setInterval(() => {
    if (Math.random() < 0.6) {
      createShootingStar();
    }
  }, 2500);
}

startShootingStars();

// Chỉ chạy một lần khi load page
function fullScreen() {
  if (!isFullScreen) {
      document.documentElement.requestFullscreen();
      isFullScreen = true;
  }
}
