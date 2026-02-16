import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calculator, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Zap, 
  ArrowRight,
  Send,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend 
} from "recharts";
import { useCreateLead } from "@/hooks/use-leads";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";

// Constants
const AI_PROCESSING_TIME_MINS = 0.5;

export default function ROICalculator() {
  // State for calculator inputs
  const [slipsPerMonth, setSlipsPerMonth] = useState(500);
  const [manualTimePerSlip, setManualTimePerSlip] = useState(7);
  const [hourlyWage, setHourlyWage] = useState(25);
  
  // Derived calculations
  const stats = useMemo(() => {
    const annualSlips = slipsPerMonth * 12;
    
    // Manual stats
    const manualAnnualHours = (annualSlips * manualTimePerSlip) / 60;
    const manualAnnualCost = manualAnnualHours * hourlyWage;
    
    // AI stats
    const aiAnnualHours = (annualSlips * AI_PROCESSING_TIME_MINS) / 60;
    const aiAnnualCost = aiAnnualHours * hourlyWage; // Assuming same wage for operator monitoring
    
    // Savings
    const annualSavings = manualAnnualCost - aiAnnualCost;
    const hoursSaved = manualAnnualHours - aiAnnualHours;
    const percentReduction = manualAnnualCost > 0 
      ? Math.round(((manualAnnualCost - aiAnnualCost) / manualAnnualCost) * 100) 
      : 0;

    // Chart Data
    const chartData = [
      {
        name: "Year 1",
        Manual: Math.round(manualAnnualCost),
        Automated: Math.round(aiAnnualCost),
      },
      {
        name: "Year 3",
        Manual: Math.round(manualAnnualCost * 3),
        Automated: Math.round(aiAnnualCost * 3),
      },
      {
        name: "Year 5",
        Manual: Math.round(manualAnnualCost * 5),
        Automated: Math.round(aiAnnualCost * 5),
      },
    ];

    return {
      manualAnnualCost,
      aiAnnualCost,
      annualSavings,
      hoursSaved,
      percentReduction,
      chartData
    };
  }, [slipsPerMonth, manualTimePerSlip, hourlyWage]);

  // Lead Form
  const createLead = useCreateLead();
  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      email: "",
      packingSlipsPerMonth: slipsPerMonth,
      manualTimePerSlip: manualTimePerSlip,
      hourlyWage: hourlyWage,
    }
  });

  const onSubmit = (data: InsertLead) => {
    // Sync current calc values before submitting
    createLead.mutate({
      ...data,
      packingSlipsPerMonth: slipsPerMonth,
      manualTimePerSlip: manualTimePerSlip,
      hourlyWage: hourlyWage,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto">
      
      {/* LEFT COLUMN - INPUTS */}
      <div className="lg:col-span-4 space-y-6">
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm sticky top-6">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-2xl text-primary">
              <Calculator className="w-6 h-6" />
              Calculator Inputs
            </CardTitle>
            <CardDescription>
              Adjust parameters to see your potential savings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            
            {/* Input 1: Slips per Month */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-foreground">Packing Slips / Month</label>
                <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">
                  {slipsPerMonth.toLocaleString()}
                </span>
              </div>
              <Slider
                value={[slipsPerMonth]}
                min={100}
                max={10000}
                step={100}
                onValueChange={(vals) => setSlipsPerMonth(vals[0])}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>100</span>
                <span>10,000+</span>
              </div>
            </div>

            {/* Input 2: Manual Time */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-foreground">Minutes per Slip (Manual)</label>
                <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">
                  {manualTimePerSlip} min
                </span>
              </div>
              <Slider
                value={[manualTimePerSlip]}
                min={1}
                max={30}
                step={0.5}
                onValueChange={(vals) => setManualTimePerSlip(vals[0])}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>1 min</span>
                <span>30 min</span>
              </div>
            </div>

            {/* Input 3: Hourly Wage */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-foreground">Hourly Wage ($)</label>
                <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">
                  ${hourlyWage}/hr
                </span>
              </div>
              <Slider
                value={[hourlyWage]}
                min={10}
                max={100}
                step={1}
                onValueChange={(vals) => setHourlyWage(vals[0])}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>$10</span>
                <span>$100+</span>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="rounded-lg bg-blue-50 p-4 border border-blue-100">
                <h4 className="font-semibold text-blue-900 flex items-center gap-2 text-sm mb-2">
                  <Zap className="w-4 h-4 text-blue-600" />
                  Assumption
                </h4>
                <p className="text-xs text-blue-800 leading-relaxed">
                  We assume our AI processes a slip in <span className="font-bold">30 seconds</span> (0.5 min) compared to your manual {manualTimePerSlip} minutes.
                </p>
              </div>
            </div>

          </CardContent>
        </Card>
      </div>

      {/* RIGHT COLUMN - RESULTS */}
      <div className="lg:col-span-8 space-y-8">
        
        {/* HERO METRICS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MetricCard 
            title="Annual Savings" 
            value={`$${Math.round(stats.annualSavings).toLocaleString()}`} 
            icon={<DollarSign className="w-5 h-5" />}
            trend="High Impact"
            color="text-green-600"
            bgColor="bg-green-50"
            borderColor="border-green-100"
          />
          <MetricCard 
            title="Hours Saved / Year" 
            value={Math.round(stats.hoursSaved).toLocaleString()} 
            icon={<Clock className="w-5 h-5" />}
            trend={`${stats.percentReduction}% Faster`}
            color="text-blue-600"
            bgColor="bg-blue-50"
            borderColor="border-blue-100"
          />
          <MetricCard 
            title="Cost Reduction" 
            value={`${stats.percentReduction}%`} 
            icon={<TrendingUp className="w-5 h-5" />}
            trend="Efficiency Gain"
            color="text-indigo-600"
            bgColor="bg-indigo-50"
            borderColor="border-indigo-100"
          />
        </div>

        {/* VISUALIZATION TABS */}
        <Tabs defaultValue="chart" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="chart">Cost Projection</TabsTrigger>
            <TabsTrigger value="breakdown">Detailed Breakdown</TabsTrigger>
          </TabsList>
          
          <TabsContent value="chart">
            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle>5-Year Cost Comparison</CardTitle>
                <CardDescription>Manual Processing vs. Intelligent Automation</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={stats.chartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#6B7280', fontSize: 12 }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#6B7280', fontSize: 12 }} 
                      tickFormatter={(value) => `$${value/1000}k`}
                    />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Bar 
                      dataKey="Manual" 
                      fill="#94A3B8" 
                      radius={[4, 4, 0, 0]} 
                      barSize={60}
                      animationDuration={1500}
                    />
                    <Bar 
                      dataKey="Automated" 
                      fill="#3B82F6" 
                      radius={[4, 4, 0, 0]} 
                      barSize={60}
                      animationDuration={1500}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="breakdown">
            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle>Operational Efficiency Impact</CardTitle>
                <CardDescription>Where the time and money goes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-border">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Processing Speed</h4>
                      <p className="text-2xl font-bold text-foreground">Instant</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <CheckCircle2 className="w-3 h-3" /> vs 4-24hrs manual
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Error Rate</h4>
                      <p className="text-2xl font-bold text-foreground">&lt; 0.1%</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <CheckCircle2 className="w-3 h-3" /> vs 4% human error
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Monthly Breakdown</h4>
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span className="text-sm">Manual Cost</span>
                      <span className="font-mono font-medium">${Math.round(stats.manualAnnualCost / 12).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-primary/5 rounded-lg border border-primary/10">
                      <span className="text-sm font-medium text-primary">Automated Cost</span>
                      <span className="font-mono font-bold text-primary">${Math.round(stats.aiAnnualCost / 12).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-100">
                      <span className="text-sm font-medium text-green-700">Net Monthly Savings</span>
                      <span className="font-mono font-bold text-green-700">+${Math.round(stats.annualSavings / 12).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* LEAD CAPTURE */}
        <Card className="bg-slate-900 text-white border-none shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <Zap className="w-64 h-64 rotate-12" />
          </div>
          
          <CardContent className="p-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-2">Email this report to yourself</h3>
                <p className="text-slate-300 mb-6">
                  Get a detailed PDF breakdown of these projections to share with your team.
                </p>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="flex gap-2">
                              <Input 
                                placeholder="work@company.com" 
                                {...field} 
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-white/30"
                              />
                              <Button 
                                type="submit" 
                                disabled={createLead.isPending}
                                className="bg-white text-slate-900 hover:bg-white/90 font-semibold"
                              >
                                {createLead.isPending ? "Sending..." : <Send className="w-4 h-4" />}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </form>
                </Form>
              </div>
              
              <div className="flex flex-col gap-4 justify-center items-start md:items-end">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Includes 3-year projection</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Detailed implementation plan</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Case studies from similar companies</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

// Subcomponent for Metric Cards
function MetricCard({ title, value, icon, trend, color, bgColor, borderColor }: any) {
  return (
    <Card className={`border ${borderColor} ${bgColor} card-hover`}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-3 rounded-xl bg-white shadow-sm ${color}`}>
            {icon}
          </div>
          <span className={`text-xs font-bold px-2 py-1 rounded-full bg-white/50 ${color}`}>
            {trend}
          </span>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className={`text-3xl font-bold ${color}`}>{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
}
