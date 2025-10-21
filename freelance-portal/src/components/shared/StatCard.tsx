import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  trend?: 'up' | 'down' | 'neutral'
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeLabel,
  icon,
  trend,
  variant = 'default'
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-600" />
      default:
        return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-600'
      case 'down':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'border-l-4 border-green-400'
      case 'warning':
        return 'border-l-4 border-yellow-400'
      case 'error':
        return 'border-l-4 border-red-400'
      case 'info':
        return 'border-l-4 border-blue-400'
      default:
        return 'border-l-4 border-primary'
    }
  }

  return (
    <Card className={`transition-all duration-200 hover:shadow-medium ${getVariantStyles()}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            
            {(change !== undefined || changeLabel) && (
              <div className="flex items-center mt-2 space-x-2">
                {change !== undefined && (
                  <div className="flex items-center space-x-1">
                    {getTrendIcon()}
                    <span className={`text-sm font-medium ${getTrendColor()}`}>
                      {change > 0 ? '+' : ''}{change}%
                    </span>
                  </div>
                )}
                {changeLabel && (
                  <span className="text-sm text-gray-500">{changeLabel}</span>
                )}
              </div>
            )}
          </div>
          
          {icon && (
            <div className="ml-4 p-3 bg-primary/10 rounded-2xl">
              <div className="text-primary">
                {icon}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}