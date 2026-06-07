import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { CategoryDistributionChart } from "@/components/dashboard/CategoryDistributionChart";
import { CategorySummaryCard } from "@/components/dashboard/CategorySummaryCard";
import { getPortfolioSnapshot } from "@/data/portfolioSnapshot";
import { calculateCategoryDistribution, calculatePortfolioSummary } from "@/utils/calculations";

export default async function DashboardPage() {
  const { computedHoldings } = await getPortfolioSnapshot();
  const summary = calculatePortfolioSummary(computedHoldings);
  const categoryDistribution = calculateCategoryDistribution(computedHoldings);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <p className="text-sm text-slate-500">持仓总览 Dashboard</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-950">组合全景</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard title="总持仓市值" value={summary.totalMarketValueCny} />
          <MetricCard title="总持仓成本" value={summary.totalCostValueCny} />
          <MetricCard title="总盈利" value={summary.totalProfitLossCny} highlight />
          <MetricCard title="总收益率" value={summary.totalProfitRate} type="percent" highlight />
        </div>

        <Card>
          <div className="mb-4 flex flex-col gap-1">
            <h3 className="text-lg font-semibold text-slate-950">资产类别分布</h3>
            <p className="text-sm text-slate-500">按 CNY 折算，市值、成本、盈亏放在同一视图里比较。</p>
          </div>
          <CategoryDistributionChart data={categoryDistribution} />
        </Card>

        <div>
          <h3 className="mb-3 text-lg font-semibold text-slate-950">首页持仓摘要</h3>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {categoryDistribution.map((item) => (
              <CategorySummaryCard key={item.key} item={item} />
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
