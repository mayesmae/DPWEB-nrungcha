const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];

const INITIAL_SIZE = 200;
const MAX_SIZE = 420;
const CLICK_GROW = 10;
const LEAVE_SHRINK = 5;

let size = INITIAL_SIZE;
let colorIndex = 0;

function updateBalloon() {
	balloon.style.width = `${size}px`;
	balloon.style.height = `${size}px`;
	balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", () => {
	size += CLICK_GROW;
	colorIndex = (colorIndex + 1) % colors.length;

	// ถ้าขนาดใหญ่กว่า 420px ให้ระเบิดและกลับไปที่ขนาดเริ่มต้น (200px) พร้อมสีแดง
	if (size > MAX_SIZE) {
		size = INITIAL_SIZE;
		colorIndex = 0;
	}

	updateBalloon();
});

balloon.addEventListener("mouseleave", () => {
	size = Math.max(INITIAL_SIZE, size - LEAVE_SHRINK);
	colorIndex = (colorIndex - 1 + colors.length) % colors.length;

	updateBalloon();
});
