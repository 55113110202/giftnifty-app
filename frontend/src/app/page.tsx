'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Clock, RefreshCw, Activity } from 'lucide-react'

interface NiftyData {
  openDateTime: string
  openValue: number
  highAfterClose: number
  lowAfterClose: number
  cmp: number
  change: number
  changePercent: number
  lastUpdated: string
}

export default function Home() {
  const [data, setData] = useState<NiftyData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/nifty`)
      const result = await response.json()
      
      if (result.success) {
        setData(result.data)
        setLastRefresh(new Date())
      } else {
        setError(result.error || 'Failed to fetch data')
      }
    } catch (err) {
      setError('Unable to connect to server')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  const isPositive = data ? data.change >= 0 : false

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Activity className="w-10 h-10 text-blue-500" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Gift NIFTY
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Live SGX NIFTY Futures Tracker</p>
        </motion.div>

        {/* Main Content */}
        {loading && !data ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <RefreshCw className="w-12 h-12 text-blue-500 animate-spin mb-4" />
            <p className="text-gray-400">Loading market data...</p>
          </motion.div>
        ) : error ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 text-center"
          >
            <p className="text-red-400 text-lg">{error}</p>
            <button
              onClick={fetchData}
              className="mt-4 px-6 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
            >
              Retry
            </button>
          </motion.div>
        ) : data ? (
          <div className="max-w-6xl mx-auto space-y-6">
            {/* CMP Card - Hero */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-5 h-5" />
                    <span className="text-sm">{data.openDateTime}</span>
                  </div>
                  <button
                    onClick={fetchData}
                    disabled={loading}
                    className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
                  >
                    <RefreshCw className={`w-5 h-5 text-gray-400 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <div className="text-center mb-8">
                  <motion.h2
                    key={data.cmp}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-7xl font-bold text-white mb-4"
                  >
                    {data.cmp.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </motion.h2>
                  
                  <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
                    isPositive 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {isPositive ? (
                      <TrendingUp className="w-6 h-6" />
                    ) : (
                      <TrendingDown className="w-6 h-6" />
                    )}
                    <span className="text-2xl font-semibold">
                      {isPositive ? '+' : ''}{data.change.toFixed(2)}
                    </span>
                    <span className="text-2xl font-semibold">
                      ({isPositive ? '+' : ''}{data.changePercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <MetricCard
                    label="Open at 15:30"
                    value={data.openValue}
                    delay={0.1}
                  />
                  <MetricCard
                    label="High After Close"
                    value={data.highAfterClose}
                    valueColor="text-green-400"
                    delay={0.2}
                  />
                  <MetricCard
                    label="Low After Close"
                    value={data.lowAfterClose}
                    valueColor="text-red-400"
                    delay={0.3}
                  />
                </div>
              </div>
            </motion.div>

            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <InfoCard
                title="About Gift NIFTY"
                description="Gift NIFTY (formerly SGX NIFTY) is a futures contract traded on the NSE International Exchange (NSE IX), providing 24-hour trading access to NIFTY 50 index."
              />
              <InfoCard
                title="Trading Hours"
                description="Tracking starts from 15:30 IST (NSE close) and continues through evening session. Data updates every 30 seconds during market hours."
              />
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-center text-gray-500 text-sm py-8"
            >
              <p>Last updated: {new Date(lastRefresh).toLocaleTimeString()}</p>
              <p className="mt-2">Data from NSE International Exchange • For informational purposes only</p>
            </motion.div>
          </div>
        ) : null}
      </div>
    </main>
  )
}

function MetricCard({ 
  label, 
  value, 
  valueColor = "text-white",
  delay = 0 
}: { 
  label: string
  value: number
  valueColor?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 rounded-xl p-6"
    >
      <p className="text-gray-400 text-sm mb-2">{label}</p>
      <p className={`text-3xl font-bold ${valueColor}`}>
        {value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
      </p>
    </motion.div>
  )
}

function InfoCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  )
}
