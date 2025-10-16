<template>
  <div class="bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 text-white min-h-screen">
    <!-- Навигация -->
    <nav class="glass-card mx-4 mt-4 p-4 flex justify-between items-center rounded-xl">
      <div class="flex items-center space-x-2">
        <i data-feather="bar-chart-2" class="text-purple-300"></i>
        <span class="text-xl font-bold bg-gradient-to-r from-purple-300 to-indigo-300 bg-clip-text text-transparent">Smart Analytics</span>
      </div>
      <div class="hidden md:flex space-x-6">
        <a href="#" class="font-medium hover:text-purple-200 transition" :class="{'text-purple-300': currentTab === 'dashboard'}">Дашборд</a>
        <a href="#" class="font-medium hover:text-purple-200 transition" :class="{'text-purple-300': currentTab === 'heatmap'}">Тепловая карта</a>
        <a href="#" class="font-medium hover:text-purple-200 transition" :class="{'text-purple-300': currentTab === 'finance'}">Финансы</a>
        <a href="#" class="font-medium hover:text-purple-200 transition" :class="{'text-purple-300': currentTab === 'devices'}">Устройства</a>
        <a href="#" class="font-medium hover:text-purple-200 transition" :class="{'text-purple-300': currentTab === 'reports'}">Отчеты</a>
      </div>
      <div class="flex items-center space-x-4">
        <select v-model="currentPeriod" class="bg-transparent border border-purple-300 rounded-lg px-3 py-1 text-purple-300">
          <option value="week">Неделя</option>
          <option value="month">Месяц</option>
          <option value="quarter">Квартал</option>
          <option value="year">Год</option>
        </select>
        <button class="p-2 rounded-full hover:bg-white/10 transition">
          <i data-feather="download" class="text-purple-200"></i>
        </button>
        <div class="w-10 h-10 rounded-full bg-purple-300 flex items-center justify-center">
          <i data-feather="user" class="text-purple-800"></i>
        </div>
      </div>
    </nav>

    <!-- Основной контент -->
    <main class="container mx-auto px-4 py-8">
      <!-- Заголовок и KPI -->
      <section class="mb-8">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 class="text-3xl md:text-4xl font-bold mb-2">Бизнес-аналитика умного дома</h1>
            <p class="text-lg text-gray-300">Мониторинг эффективности и окупаемости инвестиций</p>
          </div>
          <div class="flex items-center space-x-4 mt-4 md:mt-0">
            <div class="text-right">
              <p class="text-sm text-gray-400">Общая экономия</p>
              <p class="text-2xl font-bold text-green-400">{{ totalSavings }} ₽</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-400">ROI</p>
              <p class="text-2xl font-bold text-blue-400">{{ roi }}%</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Ключевые метрики -->
      <section class="mb-8">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="metric-card glass-card p-4 rounded-xl">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-400">Экономия энергии</p>
                <p class="text-2xl font-bold text-green-400">-32%</p>
              </div>
              <i data-feather="zap" class="text-green-400"></i>
            </div>
            <div class="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div class="bg-green-400 h-2 rounded-full" style="width: 68%"></div>
            </div>
          </div>

          <div class="metric-card glass-card p-4 rounded-xl">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-400">Окупаемость</p>
                <p class="text-2xl font-bold text-blue-400">18 мес</p>
              </div>
              <i data-feather="clock" class="text-blue-400"></i>
            </div>
            <div class="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div class="bg-blue-400 h-2 rounded-full" style="width: 42%"></div>
            </div>
          </div>

          <div class="metric-card glass-card p-4 rounded-xl">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-400">Надежность</p>
                <p class="text-2xl font-bold text-purple-400">99.2%</p>
              </div>
              <i data-feather="activity" class="text-purple-400"></i>
            </div>
            <div class="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div class="bg-purple-400 h-2 rounded-full" style="width: 99%"></div>
            </div>
          </div>

          <div class="metric-card glass-card p-4 rounded-xl">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-400">Эффективность</p>
                <p class="text-2xl font-bold text-yellow-400">87%</p>
              </div>
              <i data-feather="trending-up" class="text-yellow-400"></i>
            </div>
            <div class="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div class="bg-yellow-400 h-2 rounded-full" style="width: 87%"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Тепловая карта и финансы -->
      <section class="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
        <!-- Тепловая карта активности -->
        <div class="glass-card p-6 rounded-xl">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-semibold">Тепловая карта потребления</h2>
            <div class="flex space-x-2">
              <button @click="heatmapMode = 'energy'" 
                      class="px-3 py-1 text-sm rounded-lg transition"
                      :class="heatmapMode === 'energy' ? 'bg-purple-500/20 text-purple-300' : 'bg-white/10 hover:bg-white/20'">
                Энергия
              </button>
              <button @click="heatmapMode = 'cost'" 
                      class="px-3 py-1 text-sm rounded-lg transition"
                      :class="heatmapMode === 'cost' ? 'bg-purple-500/20 text-purple-300' : 'bg-white/10 hover:bg-white/20'">
                Затраты
              </button>
            </div>
          </div>

          <div class="grid grid-cols-4 gap-2 mb-4">
            <div class="flex items-center space-x-2">
              <div class="w-4 h-4 bg-green-100 rounded"></div>
              <span class="text-xs">Низкая</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-4 h-4 bg-green-300 rounded"></div>
              <span class="text-xs">Средняя</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-4 h-4 bg-yellow-500 rounded"></div>
              <span class="text-xs">Высокая</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-4 h-4 bg-red-500 rounded"></div>
              <span class="text-xs">Критическая</span>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div v-for="room in rooms" :key="room.id" 
                 class="heat-cell p-4 rounded-lg"
                 :class="getRoomHeatClass(room)"
                 @click="selectedRoom = room">
              <h3 class="font-medium mb-2">{{ room.name }}</h3>
              <div class="text-2xl font-bold">{{ room[heatmapMode] }} {{ heatmapMode === 'energy' ? 'кВт·ч' : '₽' }}</div>
              <p class="text-sm text-gray-400">{{ getRoomEfficiency(room) }}% эфф.</p>
            </div>
          </div>
        </div>

        <!-- Финансовая аналитика -->
        <div class="glass-card p-6 rounded-xl">
          <h2 class="text-2xl font-semibold mb-6">Финансовая аналитика</h2>
          
          <div class="space-y-4">
            <div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-gray-400">Инвестиции в систему</span>
                <span class="text-red-400 font-medium">-{{ initialInvestment }} ₽</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-2">
                <div class="bg-red-400 h-2 rounded-full" style="width: 100%"></div>
              </div>
            </div>

            <div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-gray-400">Экономия за {{ currentPeriodText }}</span>
                <span class="text-green-400 font-medium">+{{ periodSavings }} ₽</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-2">
                <div class="bg-green-400 h-2 rounded-full" :style="{ width: savingsProgress + '%' }"></div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 mt-6">
              <div class="text-center p-3 bg-blue-500/10 rounded-lg">
                <div class="text-lg font-bold text-blue-400">{{ monthsToROI }}</div>
                <p class="text-xs text-gray-400">Месяцев до окупаемости</p>
              </div>
              <div class="text-center p-3 bg-green-500/10 rounded-lg">
                <div class="text-lg font-bold text-green-400">{{ netProfit }} ₽</div>
                <p class="text-xs text-gray-400">Чистая прибыль (24 мес)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Аналитика по устройствам -->
      <section class="mb-8">
        <h2 class="text-2xl font-semibold mb-6">Эффективность устройств</h2>
        <div class="glass-card p-6 rounded-xl">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div v-for="device in topDevices" :key="device.id" 
                 class="p-4 rounded-lg border"
                 :class="getDeviceEfficiencyClass(device)">
              <div class="flex justify-between items-start mb-3">
                <div>
                  <h3 class="font-medium">{{ device.name }}</h3>
                  <p class="text-sm text-gray-400">{{ device.type }}</p>
                </div>
                <i :data-feather="device.icon" :class="'text-' + device.color + '-400'"></i>
              </div>
              <div class="space-y-2">
                <div class="flex justify-between text-sm">
                  <span>Экономия:</span>
                  <span class="text-green-400">{{ device.savings }} ₽/мес</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span>Эффективность:</span>
                  <span :class="'text-' + device.color + '-400'">{{ device.efficiency }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Детальная аналитика выбранной комнаты -->
      <section v-if="selectedRoom" class="mb-8">
        <div class="glass-card p-6 rounded-xl">
          <div class="flex justify-between items-start mb-6">
            <div>
              <h2 class="text-2xl font-semibold">Аналитика: {{ selectedRoom.name }}</h2>
              <p class="text-gray-400">Детальная статистика эффективности</p>
            </div>
            <button @click="selectedRoom = null" class="p-2 rounded-full hover:bg-white/10 transition">
              <i data-feather="x" class="w-4 h-4"></i>
            </button>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div class="text-center p-4 bg-white/5 rounded-lg">
              <div class="text-2xl font-bold text-blue-400">{{ selectedRoom.energyUsage }} кВт·ч</div>
              <p class="text-sm text-gray-400">Потребление</p>
            </div>
            <div class="text-center p-4 bg-white/5 rounded-lg">
              <div class="text-2xl font-bold text-green-400">{{ selectedRoom.cost }} ₽</div>
              <p class="text-sm text-gray-400">Затраты в месяц</p>
            </div>
            <div class="text-center p-4 bg-white/5 rounded-lg">
              <div class="text-2xl font-bold text-purple-400">{{ selectedRoom.efficiency }}%</div>
              <p class="text-sm text-gray-400">Эффективность</p>
            </div>
            <div class="text-center p-4 bg-white/5 rounded-lg">
              <div class="text-2xl font-bold text-yellow-400">{{ selectedRoom.savings }}%</div>
              <p class="text-sm text-gray-400">Экономия</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 class="font-medium mb-3">Рекомендации по оптимизации</h3>
              <ul class="space-y-2 text-sm text-gray-300">
                <li v-for="recommendation in selectedRoom.recommendations" 
                    :key="recommendation"
                    class="flex items-center space-x-2">
                  <i data-feather="check-circle" class="w-4 h-4 text-green-400"></i>
                  <span>{{ recommendation }}</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 class="font-medium mb-3">Прогноз экономии</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-400">За 12 месяцев:</span>
                  <span class="text-green-400">{{ selectedRoom.yearlySavings }} ₽</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Окупаемость улучшений:</span>
                  <span class="text-blue-400">{{ selectedRoom.roiMonths }} мес</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Подвал -->
    <footer class="mt-16 py-8 text-center text-gray-400 text-sm">
      <p>© 2024 Smart Analytics. Бизнес-аналитика умного дома.</p>
      <div class="flex justify-center space-x-4 mt-2">
        <a href="#" class="hover:text-purple-300 transition">Конфиденциальность</a>
        <a href="#" class="hover:text-purple-300 transition">Условия</a>
        <a href="#" class="hover:text-purple-300 transition">Экспорт данных</a>
      </div>
    </footer>
  </div>
</template>

<script setup>
// Реактивные данные
const currentTab = ref('dashboard')
const currentPeriod = ref('month')
const heatmapMode = ref('energy')
const selectedRoom = ref(null)

// Бизнес-метрики
const initialInvestment = ref(150000)
const totalSavings = ref(63250)
const periodSavings = ref(5250)

// Данные тепловой карты
const rooms = ref([
  { 
    id: 1, 
    name: 'Гостиная', 
    energyUsage: 45, 
    cost: 1200, 
    efficiency: 85,
    savings: 25,
    yearlySavings: 14400,
    roiMonths: 8,
    recommendations: [
      'Заменить лампы на LED',
      'Установить датчики движения',
      'Оптимизировать расписание'
    ]
  },
  { 
    id: 2, 
    name: 'Кухня', 
    energyUsage: 65, 
    cost: 1800, 
    efficiency: 72,
    savings: 18,
    yearlySavings: 10800,
    roiMonths: 12,
    recommendations: [
      'Умная розетка для техники',
      'Оптимизация работы холодильника',
      'Датчики открытия окон'
    ]
  },
  { 
    id: 3, 
    name: 'Спальня', 
    energyUsage: 25, 
    cost: 800, 
    efficiency: 92,
    savings: 32,
    yearlySavings: 9600,
    roiMonths: 6,
    recommendations: [
      'Автоматическое затемнение',
      'Интеллектуальный термостат',
      'Датчики присутствия'
    ]
  },
  { 
    id: 4, 
    name: 'Офис', 
    energyUsage: 35, 
    cost: 950, 
    efficiency: 78,
    savings: 22,
    yearlySavings: 11400,
    roiMonths: 10,
    recommendations: [
      'Умные ИБП для оборудования',
      'Автовыключение техники',
      'Мониторинг энергопотребления'
    ]
  }
])

// Топ устройства
const topDevices = ref([
  { id: 1, name: 'Умный термостат', type: 'Климат', savings: 1800, efficiency: 88, icon: 'thermometer', color: 'red' },
  { id: 2, name: 'LED освещение', type: 'Свет', savings: 1200, efficiency: 92, icon: 'sun', color: 'yellow' },
  { id: 3, name: 'Умные розетки', type: 'Энергия', savings: 800, efficiency: 85, icon: 'zap', color: 'blue' },
  { id: 4, name: 'Система безопасности', type: 'Охрана', savings: 600, efficiency: 95, icon: 'shield', color: 'green' }
])

// Вычисляемые свойства
const roi = computed(() => {
  return Math.round((totalSavings.value / initialInvestment.value) * 100)
})

const currentPeriodText = computed(() => {
  const periods = {
    week: 'неделю',
    month: 'месяц',
    quarter: 'квартал',
    year: 'год'
  }
  return periods[currentPeriod.value]
})

const savingsProgress = computed(() => {
  return Math.min((periodSavings.value / 8000) * 100, 100)
})

const monthsToROI = computed(() => {
  const remaining = initialInvestment.value - totalSavings.value
  const monthlySavings = 5250
  return Math.ceil(remaining / monthlySavings)
})

const netProfit = computed(() => {
  return totalSavings.value + (5250 * 12) - initialInvestment.value
})

// Методы
const getRoomHeatClass = (room) => {
  const value = room[heatmapMode.value]
  if (value <= 30) return 'bg-green-100/20 border border-green-400/30'
  if (value <= 60) return 'bg-green-300/20 border border-green-500/30'
  if (value <= 80) return 'bg-yellow-500/20 border border-yellow-500/30'
  return 'bg-red-500/20 border border-red-500/30'
}

const getRoomEfficiency = (room) => {
  return room.efficiency
}

const getDeviceEfficiencyClass = (device) => {
  if (device.efficiency >= 90) return 'border-green-500/30 bg-green-500/10'
  if (device.efficiency >= 80) return 'border-blue-500/30 bg-blue-500/10'
  if (device.efficiency >= 70) return 'border-yellow-500/30 bg-yellow-500/10'
  return 'border-red-500/30 bg-red-500/10'
}

// Обновляем иконки при изменении данных
watch([currentTab, currentPeriod, heatmapMode, selectedRoom], () => {
  nextTick(() => {
    if (window.feather) {
      feather.replace()
    }
  })
})
</script>