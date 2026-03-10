<template>
  <div class="placeholder-page">
    <div class="placeholder-icon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#B01020"
        stroke-width="1.5"
        width="40"
        height="40"
      >
        <path
          d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
        />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    </div>
    <div class="placeholder-title">Stock Alerts</div>
    <div class="placeholder-sub">Full stock alert management coming in the next build.</div>
  </div>
</template>
<style scoped>
.placeholder-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 14px;
  text-align: center;
}
.placeholder-icon {
  width: 80px;
  height: 80px;
  background: #fff5f6;
  border-radius: 20px;
  border: 1.5px solid #ede3e5;
  display: flex;
  align-items: center;
  justify-content: center;
}
.placeholder-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 600;
  color: #1a1016;
}
.placeholder-sub {
  font-size: 14px;
  color: #9a8589;
}
</style>
