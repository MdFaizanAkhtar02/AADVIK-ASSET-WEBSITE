"use client"

import { useInView } from "react-intersection-observer"
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

const chartData = [
  { year: "2019", growth: 100 },
  { year: "2020", growth: 115 },
  { year: "2021", growth: 145 },
  { year: "2022", growth: 160 },
  { year: "2023", growth: 195 },
  { year: "2024", growth: 230 },
  { year: "2025", growth: 280 },
]

const chartConfig = {
  growth: {
    label: "Portfolio Growth",
    color: "var(--primary)",
  },
}

export function GrowthChart() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div
            className={cn(
              "transition-all duration-700",
              inView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            )}
          >
            <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-4">
              <span className="text-sm font-medium text-primary">Investment Growth</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6 leading-tight">
              Watch Your Wealth{" "}
              <span className="text-primary">Grow With Us</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our strategic investment approach aims to deliver strong returns for our clients. See the potential growth trajectory of a well-managed portfolio over time.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "500+", label: "Happy Clients" },
                { value: "20+", label: "Years Experience" },
                { value: "Expert", label: "Guidance" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div
            className={cn(
              "transition-all duration-700 delay-200",
              inView
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            )}
          >
            <div className="rounded-2xl p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
              <h3 className="text-lg font-semibold text-foreground mb-4">Portfolio Growth Projection</h3>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted/50" />
                  <XAxis
                    dataKey="year"
                    className="text-muted-foreground"
                    tick={{ fill: 'currentColor', fontSize: 12 }}
                  />
                  <YAxis
                    className="text-muted-foreground"
                    tick={{ fill: 'currentColor', fontSize: 12 }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="growth"
                    stroke="var(--primary)"
                    strokeWidth={3}
                    fill="url(#growthGradient)"
                  />
                </AreaChart>
              </ChartContainer>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                *Illustrative projection only. Mutual fund investments are subject to market risks. Past performance is not indicative of future returns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
