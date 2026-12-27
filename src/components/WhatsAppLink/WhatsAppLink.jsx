import { useState, useEffect, useRef } from 'react'
import { apiRequest } from '../../api/client.js'

export default function WhatsAppLink({ token }) {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const pollRef = useRef(null)

  const fetchStatus = async () => {
    try {
      const res = await apiRequest('whatsapp/status', { token })
      setStatus(res.connection)
      setError(null)
      return res.connection
    } catch (err) {
      setError(err.message)
      return null
    }
  }

  useEffect(() => {
    fetchStatus().then((connection) => {
      if (connection?.status === 'connecting' || connection?.status === 'qr_ready') startPolling()
    })
    return () => { if (pollRef.current) clearInterval(pollRef.current) }
  }, [])

  const startPolling = () => {
    if (pollRef.current) clearInterval(pollRef.current)
    pollRef.current = setInterval(async () => {
      const conn = await fetchStatus()
      if (conn?.status === 'connected' || conn?.status === 'not_linked') {
        clearInterval(pollRef.current)
        pollRef.current = null
      }
    }, 3000)
  }

  const handleLink = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await apiRequest('whatsapp/link', { token, method: 'POST' })
      setStatus(res.connection)
      startPolling()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDisconnect = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await apiRequest('whatsapp/disconnect', { token, method: 'POST' })
      setStatus(res.connection)
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const isConnected = status?.status === 'connected'
  const hasQR = status?.status === 'qr_ready' && status?.qrDataUrl

  return (
    <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5 sm:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center">
          <svg className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </div>
        <div>
          <h3 className="text-base font-semibold text-[#1c1917]">WhatsApp</h3>
          <p className="text-xs text-[#78716c]">
            {isConnected
              ? `Connected — ${status.phoneNumber || 'linked'}`
              : 'Link your WhatsApp to send messages'}
          </p>
        </div>
        {isConnected && (
          <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Connected
          </span>
        )}
      </div>

      {(error || (!isConnected && status?.error)) && (
        <div role="alert" className="mb-4 px-3 py-2 rounded-lg bg-red-50 text-red-700 text-sm">{error || status.error}</div>
      )}

      {hasQR && (
        <div className="flex flex-col items-center gap-3 mb-4">
          <p className="text-sm text-[#44403c]">Scan this QR code with your WhatsApp app:</p>
          <img src={status.qrDataUrl} alt="WhatsApp QR Code" className="w-56 h-56 rounded-xl border border-[#e7e5e4]" />
          <p className="text-xs text-[#78716c]">Open WhatsApp → Settings → Linked devices → Link a device</p>
        </div>
      )}

      {status?.status === 'connecting' && (
        <div className="mb-4 px-3 py-2 rounded-lg bg-amber-50 text-amber-700 text-sm">Connecting to WhatsApp...</div>
      )}

      <div className="flex gap-3">
        {!isConnected && (
          <button
            onClick={handleLink}
            disabled={loading}
            className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-[#25D366] hover:bg-[#1da851] disabled:opacity-50 transition-colors"
          >
            {loading ? 'Connecting...' : hasQR ? 'Refresh QR' : 'Link WhatsApp'}
          </button>
        )}
        {isConnected && (
          <button
            onClick={handleDisconnect}
            disabled={loading}
            className="px-4 py-2 rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Disconnecting...' : 'Disconnect'}
          </button>
        )}
      </div>
    </div>
  )
}
