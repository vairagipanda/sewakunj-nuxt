export function useBookingModal() {
  const isOpen = useState<boolean>('sewakunj-booking-open', () => false)
  const selectedRoom = useState<string>('sewakunj-booking-room', () => '')

  function open(roomName = '') {
    selectedRoom.value = roomName
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  return { isOpen, selectedRoom, open, close }
}
