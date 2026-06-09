"use client";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";

interface BarChartDataPoint {
  name: string;
  value: number;
}

interface PieChartDataPoint {
  name: string;
  value: number;
}

interface FinChartProps {
  type: "bar" | "pie";
  title: string;
  description?: string;
  data: BarChartDataPoint[] | PieChartDataPoint[];
  colors?: string[];
  height?: number;
}

const DEFAULT_COLORS = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

export function FinChart({
  type,
  title,
  description,
  data,
  colors = DEFAULT_COLORS,
  height = 300,
}: FinChartProps) {
  // Validar que haya datos
  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent className="h-72 flex items-center justify-center text-muted-foreground">
          No hay datos para mostrar
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>

      <CardContent>
        {type === "bar" ? (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={data as BarChartDataPoint[]}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Legend />
              <Bar dataKey="value" fill={colors[0]} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie
                data={data as PieChartDataPoint[]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) =>
                  `${name}: $${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {(data as PieChartDataPoint[]).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) =>
                  `$${(value as number).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                }
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
