<script lang="ts">
  import { kpiData, chartData, recentActivity } from '$lib/data';
</script>

<div class="space-y-6">
  <!-- KPI Stats Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {#each kpiData as stat}
      <div class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-slate-500">{stat.title}</p>
            <h3 class="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
          </div>
          <div class={`p-3 rounded-full ${stat.type === 'jira' ? 'bg-blue-100 text-blue-600' : stat.type === 'github' ? 'bg-slate-100 text-slate-800' : stat.type === 'alert' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d={stat.icon}/></svg>
          </div>
        </div>
        <div class="mt-4 flex items-center text-sm">
          <span class={stat.change.includes('+') ? 'text-green-500' : stat.change === '0' ? 'text-slate-400' : 'text-red-500'}>
            {stat.change}
          </span>
          <span class="text-slate-400 ml-2">from last week</span>
        </div>
      </div>
    {/each}
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Main Chart Area -->
    <div class="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-slate-100">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-lg font-bold text-slate-800">Commit & Ticket Velocity</h3>
        <select class="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
        </select>
      </div>
      
      <!-- CSS Visual Chart -->
      <div class="h-64 flex items-end justify-between gap-2 px-2">
        {#each chartData as point}
          <div class="w-full flex flex-col gap-1 group cursor-pointer">
            <div class="relative w-full bg-blue-500 rounded-t-sm hover:opacity-80 transition-all duration-500 ease-out" style="height: {point.desktop}%">
               <!-- Tooltip -->
               <div class="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded pointer-events-none transition-opacity">
                 {point.desktop} commits
               </div>
            </div>
            <div class="w-full bg-blue-200 rounded-t-sm hover:opacity-80 transition-all duration-500 ease-out" style="height: {point.mobile}%"></div>
            <p class="text-xs text-center text-slate-400 mt-2">{point.month}</p>
          </div>
        {/each}
      </div>
    </div>

    <!-- Recent Activity Feed -->
    <div class="bg-white rounded-xl shadow-sm p-6 border border-slate-100">
      <h3 class="text-lg font-bold text-slate-800 mb-4">Team Activity</h3>
      <div class="space-y-4">
        {#each recentActivity as activity}
          <div class="flex items-start gap-3 pb-4 border-b border-slate-50 last:border-0">
            <div class="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
              {activity.user.substring(0,2).toUpperCase()}
            </div>
            <div>
              <p class="text-sm text-slate-800">
                <span class="font-semibold">{activity.user}</span> {activity.action}
              </p>
              <p class="text-xs text-slate-400 mt-1">{activity.time}</p>
            </div>
            <div class="ml-auto">
               <span class={`w-2 h-2 rounded-full block ${activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
            </div>
          </div>
        {/each}
      </div>
      
      <button class="w-full mt-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
        View All Activity
      </button>
    </div>
  </div>
</div>
