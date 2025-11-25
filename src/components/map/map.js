import { Loader } from '@googlemaps/js-api-loader'
import { shallowRef } from 'vue'
import { MarkerClusterer } from '@googlemaps/markerclusterer'
import { UfoodMarkerRenderer } from '@/util/marker-renderer.js'
import ToggleButton from '@/components/buttons/toggle-button.vue'
import { showToast } from '@/util/toast-manager.helper.js'
const googleMapsApiKey = import.meta.env.VITE_APP_GOOGLE_MAPS_API_KEY
const googleMapId = import.meta.env.VITE_APP_GOOGLE_MAP_ID

export default {
  name: 'RestaurantsMap',
  components: { ToggleButton },
  props: {
    restaurants: {
      type: Array,
      required: true,
    },
    searchRadius: {
      type: Number,
      default: 20000,
    },
  },
  data() {
    return {
      mapLoader: new Loader({
        apiKey: googleMapsApiKey,
        version: 'weekly',
        libraries: ['marker', 'places'],
      }),
      map: shallowRef(null),
      markers: shallowRef([]),
      markerCluster: shallowRef(null),
      bounds: shallowRef(null),
      userPosition: null,
      showFullMap: false,
    }
  },
  watch: {
    restaurants: {
      handler() {
        this.updateMarkers()
      },
      deep: true,
      immediate: true,
    },
  },
  mounted() {
    this.initMap()
  },
  methods: {
    async initMap() {
      await this.mapLoader.load()

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            this.userPosition = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            }
            this.initGoogleMap(this.userPosition)
          },
          (err) => {
            showToast('Impossible de récupérer la position', 'error')
            console.warn('Impossible de récupérer la position', err)
            this.initGoogleMap({ lat: 45.395, lng: -73.892 })
          },
        )
      } else {
        this.initGoogleMap({ lat: 45.395, lng: -73.892 })
      }
    },
    async initGoogleMap(center) {
      // eslint-disable-next-line no-undef
      this.map = new google.maps.Map(document.getElementById('mapContainer'), {
        zoom: 10,
        center,
        mapId: googleMapId,
      })

      await this.updateMarkers()
    },
    async updateMarkers() {
      if (!this.map) return

      this.markers.forEach((m) => m.setMap(null))
      this.markers = []
      if (this.markerCluster) {
        this.markerCluster.clearMarkers()
      }

      // eslint-disable-next-line no-undef
      this.bounds = new google.maps.LatLngBounds()
      // eslint-disable-next-line no-undef
      const placesService = new google.maps.places.PlacesService(this.map)

      this.restaurants.forEach((restaurant) => {
        if (!restaurant.location?.coordinates) return

        const position = {
          lat: restaurant.location.coordinates[1],
          lng: restaurant.location.coordinates[0],
        }

        // eslint-disable-next-line no-undef
        const marker = new google.maps.marker.AdvancedMarkerElement({
          map: this.map,
          position,
        })

        placesService.getDetails(
          {
            placeId: restaurant.place_id,
            fields: ['name', 'formatted_address', 'rating', 'website'],
          },
          (place, status) => {
            // eslint-disable-next-line no-undef
            if (status === google.maps.places.PlacesServiceStatus.OK && place) {
              // eslint-disable-next-line no-undef
              const infoWindow = new google.maps.InfoWindow({
                content: `
                    <div style="font-weight:bold">${place.name}</div>
                    <div>${place.formatted_address || restaurant.address || ''}</div>
                    ${place.rating ? `<div>Rating: ${place.rating}</div>` : ''}
                    ${place.website ? `<div><a href="${place.website}" target="_blank">Website</a></div>` : ''}
                  `,
              })
              marker.addListener('click', () => infoWindow.open(this.map, marker))
            }
          },
        )

        this.markers.push(marker)
        this.bounds.extend(position)
      })

      this.markerCluster = new MarkerClusterer({
        map: this.map,
        markers: this.markers,
        renderer: UfoodMarkerRenderer,
      })
      if (!this.bounds.isEmpty() && this.showFullMap) this.map.fitBounds(this.bounds)
    },
    toggleShowFullMap($event) {
      this.showFullMap = $event
      this.showFullMap ? this.map.fitBounds(this.bounds) : this.recenterMap()
    },
    recenterMap() {
      this.map.setCenter(this.userPosition)
      this.map.setZoom(10)
    },
  },
}
