interface CustomerMenuProps {
  onLogout: () => void
}

export default function CustomerMenu({ onLogout }: CustomerMenuProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="hidden md:block text-sm text-gray-600">Hi, Customer</div>
      <button className="hidden md:inline-flex border border-gray-200 px-4 py-2 rounded-lg text-sm">My Bookings</button>
      <button className="border border-gray-200 px-4 py-2 rounded-lg text-sm" onClick={onLogout}>
        Logout
      </button>
    </div>
  )
}
