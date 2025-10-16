<template>
  <div>
    <div id="vanta-bg" class="fixed inset-0 z-0"></div>
    <div class="relative z-10">
      <NuxtPage />
    </div>
  </div>
</template>

<script setup>
onMounted(() => {
  // Vanta.js фон
  if (window.VANTA) {
    VANTA.DOTS({
      el: "#vanta-bg",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0x7e5cef,
      color2: 0x4f46e5,
      backgroundColor: 0x0,
      spacing: 30.00,
      showLines: false
    })
  }

  // Feather иконки
  if (window.feather) {
    feather.replace()
  }
})
</script>