export function translateDay(day) {
  switch (day) {
    case 'Sunday':
      return 'Dimanche'
    case 'Monday':
      return 'Lundi'
    case 'Tuesday':
      return 'Mardi'
    case 'Wednesday':
      return 'Mercredi'
    case 'Thursday':
      return 'Jeudi'
    case 'Friday':
      return 'Vendredi'
    default:
      return day
  }
}
