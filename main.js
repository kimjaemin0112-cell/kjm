// main.js

// App State
let map;
let userMarker;
let userLocation = { lat: 35.9680, lng: 126.9580 }; // Initial fallback (center of campus)
let currentDestination = null;
let currentRouteLine = null;
let currentRouteDistance = null;
let markers = [];
let routeInterval = null;

// Pace settings (meters per minute)
const PACES = {
  slow: 60,
  normal: 80,
  fast: 110
};
let currentPace = 'normal';

document.addEventListener('DOMContentLoaded', () => {
  initMap();
  setupEventListeners();
  loadMarkers('all');
});

function initMap() {
  // Initialize map centered at Wonkwang Univ
  map = L.map('map', {
    zoomControl: false // We use custom positioning if needed, or default but styled
  }).setView([userLocation.lat, userLocation.lng], 16);

  L.control.zoom({
    position: 'topright'
  }).addTo(map);

  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  // Initialize User Marker (Simulated GPS)
  const userIcon = L.divIcon({
    className: 'custom-marker',
    html: '🚶',
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
  
  userMarker = L.marker([userLocation.lat, userLocation.lng], { 
    icon: userIcon, 
    zIndexOffset: 1000,
    draggable: true 
  }).addTo(map);

  userMarker.on('dragend', function(e) {
    if (currentRouteLine && currentDestination) {
      drawRoute();
    }
  });
  
  // Create a tooltip to tell user they can drag it
  userMarker.bindTooltip("출발지를 드래그해서 옮길 수 있습니다!", { permanent: false, direction: 'top' });

  // Add Obstacles
  window.mapData.obstacles.forEach(obs => {
    L.circle([obs.lat, obs.lng], {
      color: 'red',
      fillColor: '#f03',
      fillOpacity: 0.3,
      radius: obs.radius
    }).addTo(map).bindPopup(obs.message);
  });
}

function loadMarkers(filterType) {
  // Clear existing markers
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  let items = [];
  if (filterType === 'all' || filterType === 'building') items = items.concat(window.mapData.buildings);
  if (filterType === 'all' || filterType === 'restaurant') items = items.concat(window.mapData.restaurants);

  items.forEach(item => {
    const icon = L.divIcon({
      className: 'custom-marker',
      html: item.icon,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    const marker = L.marker([item.lat, item.lng], { icon }).addTo(map);
    
    marker.on('click', () => {
      selectDestination(item);
    });

    markers.push(marker);
  });
}

function selectDestination(item) {
  currentDestination = item;
  
  // Update Bottom Sheet UI
  document.getElementById('sheetTitle').textContent = item.name;
  
  let desc = item.description;
  if (item.prosCons) desc += `<br><small style="color:#6b7280;">${item.prosCons}</small>`;
  document.getElementById('sheetDesc').innerHTML = desc;

  if (item.type === 'restaurant' && item.rating) {
    document.getElementById('ratingDisplay').classList.remove('hidden');
    document.getElementById('ratingVal').textContent = item.rating.toFixed(1);
  } else {
    document.getElementById('ratingDisplay').classList.add('hidden');
  }

  // Show Location Info, hide Route Info
  document.getElementById('locationInfo').classList.remove('hidden');
  document.getElementById('routeInfo').classList.add('hidden');
  document.getElementById('startRouteBtn').classList.remove('hidden');

  openBottomSheet();
  
  // Center Map
  map.flyTo([item.lat, item.lng], 17, { duration: 0.5 });
}

function startRoute() {
  if (!currentDestination) return;

  // Switch UI to Route Info
  document.getElementById('locationInfo').classList.add('hidden');
  document.getElementById('routeInfo').classList.remove('hidden');
  
  document.getElementById('routeEnd').textContent = currentDestination.name.split(' ')[0]; // short name

  drawRoute();
}

async function drawRoute() {
  if (currentRouteLine) {
    map.removeLayer(currentRouteLine);
  }
  currentRouteDistance = null;

  const startLat = userMarker.getLatLng().lat;
  const startLng = userMarker.getLatLng().lng;
  const endLat = currentDestination.lat;
  const endLng = currentDestination.lng;
  const start = [startLat, startLng];
  const end = [endLat, endLng];

  // Check for obstacles
  let hasObstacle = false;
  window.mapData.obstacles.forEach(obs => {
    const dist = map.distance(start, [obs.lat, obs.lng]);
    if (dist < 300) {
      hasObstacle = true;
    }
  });

  const warningEl = document.getElementById('obstacleWarning');
  if (hasObstacle) {
    warningEl.classList.remove('hidden');
  } else {
    warningEl.classList.add('hidden');
  }

  // Fetch actual walking route from OSRM API
  try {
    const url = `https://router.project-osrm.org/route/v1/foot/${startLng},${startLat};${endLng},${endLat}?overview=full&geometries=geojson`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.routes && data.routes.length > 0) {
      const routeCoords = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
      currentRouteLine = L.polyline(routeCoords, {
        color: '#3b82f6',
        weight: 6,
        opacity: 0.8,
        className: 'route-line'
      }).addTo(map);
      
      // Update distance based on actual routing
      const dist = data.routes[0].distance;
      currentRouteDistance = dist;
      document.getElementById('routeDist').textContent = Math.round(dist) + ' m';
      
      const speed = PACES[currentPace];
      const timeMins = Math.ceil(dist / speed);
      document.getElementById('routeTime').textContent = timeMins + ' 분';
    } else {
      throw new Error('No route found');
    }
  } catch (e) {
    // Fallback to straight line if API fails
    currentRouteLine = L.polyline([start, end], {
      color: '#3b82f6',
      weight: 5,
      dashArray: '10, 10',
      className: 'route-line'
    }).addTo(map);
    updateETA(); // Use crow-flies distance
  }

  map.fitBounds(currentRouteLine.getBounds(), { padding: [50, 50] });
}

function updateETA() {
  if (!currentDestination) return;
  
  let dist;
  if (currentRouteDistance !== null) {
    dist = currentRouteDistance;
  } else {
    dist = map.distance(userMarker.getLatLng(), [currentDestination.lat, currentDestination.lng]);
  }
  document.getElementById('routeDist').textContent = Math.round(dist) + ' m';

  const speed = PACES[currentPace];
  const timeMins = Math.ceil(dist / speed);
  document.getElementById('routeTime').textContent = timeMins + ' 분';
}

function simulateArrival() {
  if (!currentDestination) return;
  
  // Move user to destination
  userMarker.setLatLng([currentDestination.lat, currentDestination.lng]);
  userLocation = userMarker.getLatLng(); // Update actual location state
  
  if (currentRouteLine) {
    map.removeLayer(currentRouteLine);
    currentRouteLine = null;
  }
  
  // Show Rating Modal
  document.getElementById('arrivedDest').textContent = currentDestination.name;
  document.getElementById('ratingModal').classList.remove('hidden');
  
  closeBottomSheet();
}

function resetStars() {
  document.querySelectorAll('.stars span').forEach(star => {
    star.style.filter = 'grayscale(100%)';
  });
}

function openBottomSheet() {
  const sheet = document.getElementById('bottomSheet');
  sheet.classList.add('visible');
  document.body.classList.add('sheet-open');
}

function closeBottomSheet() {
  const sheet = document.getElementById('bottomSheet');
  sheet.classList.remove('visible');
  document.body.classList.remove('sheet-open');
  currentDestination = null;
  currentRouteDistance = null;
  if (currentRouteLine) {
    map.removeLayer(currentRouteLine);
    currentRouteLine = null;
  }
}

function setupEventListeners() {
  // Filters
  document.querySelectorAll('.tag').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      loadMarkers(e.target.dataset.filter);
    });
  });

  // Bottom Sheet Handle
  let startY = 0;
  const handle = document.querySelector('.sheet-handle');
  handle.addEventListener('touchstart', e => startY = e.touches[0].clientY);
  handle.addEventListener('touchend', e => {
    const endY = e.changedTouches[0].clientY;
    if (endY - startY > 50) closeBottomSheet();
  });

  // Action Buttons
  document.getElementById('startRouteBtn').addEventListener('click', startRoute);
  document.getElementById('cancelRouteBtn').addEventListener('click', closeBottomSheet);
  document.getElementById('simulateArrivalBtn').addEventListener('click', simulateArrival);
  
  document.getElementById('gpsBtn').addEventListener('click', () => {
    // Simulate finding location
    map.flyTo(userMarker.getLatLng(), 17);
    
    // Add pulse animation class if we wanted to
    const el = userMarker.getElement();
    if (el) {
      el.style.transform += ' scale(1.2)';
      setTimeout(() => el.style.transform = el.style.transform.replace(' scale(1.2)', ''), 300);
    }
  });

  // Pace Selection
  document.querySelectorAll('.pace-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.pace-btn').forEach(b => b.classList.remove('active'));
      const target = e.target.closest('.pace-btn');
      target.classList.add('active');
      currentPace = target.dataset.pace;
      updateETA();
    });
  });

  // Rating Modal
  const stars = document.querySelectorAll('.stars span');
  stars.forEach(star => {
    star.addEventListener('click', (e) => {
      const val = parseInt(e.target.dataset.val);
      resetStars();
      stars.forEach((s, idx) => {
        if (idx < val) s.style.filter = 'grayscale(0%)';
      });
    });
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('ratingModal').classList.add('hidden');
    resetStars();
  });

  document.getElementById('submitRatingBtn').addEventListener('click', () => {
    alert('별점이 성공적으로 제출되었습니다! 감사합니다.');
    document.getElementById('ratingModal').classList.add('hidden');
    resetStars();
  });

  // Search with Autocomplete
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchBtn = document.getElementById('searchBtn');
  
  function renderSearchResults(query) {
    const allItems = [...window.mapData.buildings, ...window.mapData.restaurants];
    let filtered = allItems;
    if (query) {
      filtered = allItems.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
    }
    
    searchResults.innerHTML = '';
    if (filtered.length === 0) {
      searchResults.innerHTML = '<div class="search-result-item" style="color:var(--text-muted)">검색 결과가 없습니다.</div>';
    } else {
      filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'search-result-item';
        div.innerHTML = `<span>${item.icon}</span> <span>${item.name}</span>`;
        div.addEventListener('click', () => {
          selectDestination(item);
          searchInput.value = item.name;
          searchResults.classList.add('hidden');
        });
        searchResults.appendChild(div);
      });
    }
    searchResults.classList.remove('hidden');
  }

  searchInput.addEventListener('focus', () => {
    renderSearchResults(searchInput.value);
  });

  searchInput.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  searchBtn.addEventListener('click', () => {
    const q = searchInput.value.toLowerCase();
    if (!q) return;
    const allItems = [...window.mapData.buildings, ...window.mapData.restaurants];
    const found = allItems.find(item => item.name.toLowerCase().includes(q));
    if (found) {
      selectDestination(found);
      searchResults.classList.add('hidden');
    } else {
      alert('목적지를 찾을 수 없습니다.');
    }
  });

  // Hide search results on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      searchResults.classList.add('hidden');
    }
  });
}
