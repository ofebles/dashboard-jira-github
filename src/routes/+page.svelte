<script lang="ts">
  import { activeTickets, testResults, teamProgress, metrics } from "$lib/data";
  import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
  } from "$lib/components/ui/card";

  // Group tickets by status
  const openTickets = activeTickets.filter((t) => t.status === "open");
  const inProgressTickets = activeTickets.filter(
    (t) => t.status === "in-progress",
  );
  const toReviewTickets = activeTickets.filter((t) => t.status === "to-review");
</script>

<div class="flex gap-6 h-full pb-4">
  <!-- Kanban Board Area -->
  <div class="flex-1 flex gap-4 min-w-0">
    <!-- Open Column -->
    <div
      class="flex-1 bg-white rounded-2xl flex flex-col border border-slate-200 shadow-sm overflow-hidden"
    >
      <div class="p-4 border-b border-slate-100">
        <h3 class="font-bold text-slate-700 flex items-center justify-between">
          Open Tickets
          <span
            class="bg-red-50 px-2 py-0.5 rounded-full text-xs text-red-600 font-medium"
            >{openTickets.length}</span
          >
        </h3>
      </div>
      <div class="flex-1 p-3 space-y-3 overflow-y-auto bg-slate-50/50">
        {#each openTickets as ticket}
          <div
            class="bg-red-50 p-4 rounded-xl border border-red-100 hover:shadow-md transition-all cursor-pointer group"
          >
            <div class="flex justify-between items-start mb-2">
              <span class="text-xs font-bold text-red-800">{ticket.id}</span>
              <div
                class="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-[0.6rem] font-bold text-red-800"
              >
                U
              </div>
            </div>
            <p class="text-sm font-medium text-slate-700 leading-snug">
              {ticket.description}
            </p>
          </div>
        {/each}
      </div>
    </div>

    <!-- In Progress Column -->
    <div
      class="flex-1 bg-white rounded-2xl flex flex-col border border-slate-200 shadow-sm overflow-hidden"
    >
      <div class="p-4 border-b border-slate-100">
        <h3 class="font-bold text-slate-700 flex items-center justify-between">
          In Progress
          <span
            class="bg-yellow-50 px-2 py-0.5 rounded-full text-xs text-yellow-600 font-medium"
            >{inProgressTickets.length}</span
          >
        </h3>
      </div>
      <div class="flex-1 p-3 space-y-3 overflow-y-auto bg-slate-50/50">
        {#each inProgressTickets as ticket}
          <div
            class="bg-[#FFF8DD] p-4 rounded-xl border border-yellow-100 hover:shadow-md transition-all cursor-pointer group relative"
          >
            <div class="flex justify-between items-start mb-2">
              <span class="text-xs font-bold text-amber-700">{ticket.id}</span>
              <div class="flex items-center gap-2">
                {#if ticket.flag}
                  <span class="text-red-500">🚩</span>
                {/if}
                <div
                  class="w-6 h-6 rounded-full bg-yellow-200 flex items-center justify-center text-[0.6rem] font-bold text-yellow-800"
                >
                  U
                </div>
              </div>
            </div>
            <p class="text-sm font-medium text-slate-700 leading-snug">
              {ticket.description}
            </p>
          </div>
        {/each}
      </div>
    </div>

    <!-- To Review Column -->
    <div
      class="flex-1 bg-white rounded-2xl flex flex-col border border-slate-200 shadow-sm overflow-hidden"
    >
      <div class="p-4 border-b border-slate-100">
        <h3 class="font-bold text-slate-700 flex items-center justify-between">
          To Review
          <span
            class="bg-blue-50 px-2 py-0.5 rounded-full text-xs text-blue-600 font-medium"
            >{toReviewTickets.length}</span
          >
        </h3>
      </div>
      <div class="flex-1 p-3 space-y-3 overflow-y-auto bg-slate-50/50">
        {#each toReviewTickets as ticket}
          <div
            class="bg-blue-50 p-4 rounded-xl border border-blue-100 hover:shadow-md transition-all cursor-pointer group"
          >
            <div class="flex justify-between items-start mb-2">
              <span class="text-xs font-bold text-blue-800">{ticket.id}</span>
              <div class="flex items-center gap-2">
                {#if ticket.flag}
                  <span class="text-red-500">🚩</span>
                {/if}
                <div
                  class="w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-[0.6rem] font-bold text-blue-800"
                >
                  U
                </div>
              </div>
            </div>
            <p class="text-sm font-medium text-slate-700 leading-snug">
              {ticket.description}
            </p>
          </div>
        {/each}
      </div>
    </div>
  </div>

  <!-- Right Sidebar Area -->
  <div class="w-80 flex flex-col gap-4">
    <!-- Test Results Chart -->
    <Card class="bg-white/60 border-white/60">
      <CardHeader class="pb-2">
        <CardTitle
          class="text-sm flex items-center justify-between text-slate-700"
        >
          Last 3 Days Test Results
          <div class="flex gap-2 text-[0.6rem] font-bold uppercase">
            <span class="flex items-center gap-1"
              ><span class="w-2 h-2 rounded-sm bg-green-500"></span> Success</span
            >
            <span class="flex items-center gap-1"
              ><span class="w-2 h-2 rounded-sm bg-red-500"></span> Failed</span
            >
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div class="flex items-end justify-between h-32 px-2 gap-4">
          <!-- EPG -->
          <div class="flex-1 flex flex-col gap-1 items-center">
            <div
              class="w-full bg-red-500 rounded-sm"
              style="height: {testResults.epg.failed * 10}%"
            ></div>
            <div
              class="w-full bg-green-500 rounded-sm"
              style="height: {testResults.epg.success * 10}%"
            ></div>
            <p class="text-[0.65rem] font-bold text-slate-500 mt-1">EPG</p>
          </div>
          <!-- OBAPI -->
          <div class="flex-1 flex flex-col gap-1 items-center">
            <div
              class="w-full bg-red-500 rounded-sm"
              style="height: {testResults.obapi.failed * 10}%"
            ></div>
            <div
              class="w-full bg-green-500 rounded-sm"
              style="height: {testResults.obapi.success * 10}%"
            ></div>
            <p class="text-[0.65rem] font-bold text-slate-500 mt-1">OBAPI</p>
          </div>
          <!-- PAYMENTS -->
          <div class="flex-1 flex flex-col gap-1 items-center">
            <div
              class="w-full bg-red-500 rounded-sm"
              style="height: {testResults.payments.failed * 10}%"
            ></div>
            <div
              class="w-full bg-green-500 rounded-sm"
              style="height: {testResults.payments.success * 10}%"
            ></div>
            <p class="text-[0.65rem] font-bold text-slate-500 mt-1">PAYMENTS</p>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Team Progress Bars -->
    <Card class="bg-white/60 border-white/60 flex-1">
      <CardContent class="pt-6 space-y-4">
        {#each teamProgress as team}
          <div class="group cursor-pointer">
            <div class="flex justify-between items-center text-xs mb-1">
              <span class="font-bold text-slate-700"
                >{team.group} - {team.tickets} tickets</span
              >
              <div
                class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span class="bg-red-500 text-white px-1 rounded text-[0.6rem]"
                  >Open: {team.open}</span
                >
                <span
                  class="bg-yellow-500 text-white px-1 rounded text-[0.6rem]"
                  >In Progress: {team.inProgress}</span
                >
              </div>
            </div>
            <div class="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                class="h-full bg-green-600 rounded-full"
                style="width: 75%"
              ></div>
            </div>
          </div>
        {/each}
      </CardContent>
    </Card>

    <!-- Metrics Table -->
    <Card class="bg-white/60 border-white/60 overflow-hidden">
      <table class="w-full text-xs text-center">
        <thead class="bg-white/50 border-b border-slate-200">
          <tr>
            <th class="py-2 px-2 text-slate-500 font-bold"></th>
            <th class="py-2 px-2 text-slate-500 font-bold">IOCLQ</th>
            <th class="py-2 px-2 text-slate-500 font-bold">CTLQ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          {#each metrics as metric}
            <tr>
              <td
                class="py-2 px-2 text-left font-medium text-slate-600 bg-white/30"
                >{metric.category}</td
              >
              <td class="py-2 px-2 text-white font-bold bg-blue-300"
                >{metric.ioclq}</td
              >
              <td class="py-2 px-2 text-white font-bold bg-orange-300"
                >{metric.ctlo}</td
              >
            </tr>
          {/each}
        </tbody>
      </table>
    </Card>
  </div>
</div>

<!-- Footer StatsOverlay -->
<div
  class="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-12 text-center pointer-events-none"
>
  <div>
    <p class="text-sm font-medium text-slate-500 mb-1">Testing Tickets</p>
    <h4 class="text-3xl font-bold text-slate-800">15</h4>
  </div>
  <div>
    <p class="text-sm font-medium text-slate-500 mb-1">Done Tickets</p>
    <h4 class="text-3xl font-bold text-slate-800">19</h4>
  </div>
</div>
