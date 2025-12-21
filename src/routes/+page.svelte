<script lang="ts">
  import { activeTickets, testResults, teamProgress, metrics } from "$lib/data";
  import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
  } from "$lib/components/ui/card";
  import * as Avatar from "$lib/components/ui/avatar";
  import { Badge } from "$lib/components/ui/badge";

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
          <Badge
            variant="secondary"
            class="bg-red-50 text-red-600 hover:bg-red-50 border-red-100"
          >
            {openTickets.length}
          </Badge>
        </h3>
      </div>
      <div class="flex-1 p-3 space-y-3 overflow-y-auto bg-slate-50/50">
        {#each openTickets as ticket}
          <div
            class="bg-white p-4 rounded-xl border border-slate-200 hover:shadow-md transition-all cursor-pointer group"
          >
            <div class="flex justify-between items-start mb-3">
              <Badge
                variant="outline"
                class="text-[0.6rem] font-bold border-slate-200 bg-slate-50/50"
              >
                {ticket.id}
              </Badge>
              {#if ticket.flag}
                <span class="text-xs">🚩</span>
              {/if}
            </div>
            <p
              class="text-[0.7rem] text-slate-600 leading-relaxed font-medium mb-4 line-clamp-2"
            >
              {ticket.description}
            </p>
            <div
              class="flex items-center justify-between mt-auto pt-2 border-t border-slate-50"
            >
              <div class="flex -space-x-2">
                <Avatar.Root
                  class="w-6 h-6 border-2 border-white shadow-sm font-bold"
                >
                  <Avatar.Fallback
                    class="bg-indigo-100 text-indigo-600 text-[0.6rem]"
                    >U</Avatar.Fallback
                  >
                </Avatar.Root>
              </div>
              <div class="h-1.5 w-12 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full bg-slate-300 rounded-full w-1/4"></div>
              </div>
            </div>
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
          <Badge
            variant="secondary"
            class="bg-amber-50 text-amber-600 hover:bg-amber-50 border-amber-100"
          >
            {inProgressTickets.length}
          </Badge>
        </h3>
      </div>
      <div class="flex-1 p-3 space-y-3 overflow-y-auto bg-slate-50/50">
        {#each inProgressTickets as ticket}
          <div
            class="bg-white p-4 rounded-xl border border-slate-200 border-l-4 border-l-amber-400 hover:shadow-md transition-all cursor-pointer group relative"
          >
            <div class="flex justify-between items-start mb-3">
              <Badge
                variant="outline"
                class="text-[0.6rem] font-bold border-slate-200 bg-slate-50/50"
              >
                {ticket.id}
              </Badge>
              {#if ticket.flag}
                <span class="text-xs">🚩</span>
              {/if}
            </div>
            <p
              class="text-[0.7rem] text-slate-600 leading-relaxed font-medium mb-4 line-clamp-2"
            >
              {ticket.description}
            </p>
            <div
              class="flex items-center justify-between mt-auto pt-2 border-t border-slate-50"
            >
              <div class="flex -space-x-2">
                <Avatar.Root
                  class="w-6 h-6 border-2 border-white shadow-sm font-bold"
                >
                  <Avatar.Fallback
                    class="bg-amber-100 text-amber-600 text-[0.6rem]"
                    >U</Avatar.Fallback
                  >
                </Avatar.Root>
              </div>
              <div class="h-1.5 w-12 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full bg-amber-400 rounded-full w-3/4"></div>
              </div>
            </div>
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
          <Badge
            variant="secondary"
            class="bg-blue-50 text-blue-600 hover:bg-blue-50 border-blue-100"
          >
            {toReviewTickets.length}
          </Badge>
        </h3>
      </div>
      <div class="flex-1 p-3 space-y-3 overflow-y-auto bg-slate-50/50">
        {#each toReviewTickets as ticket}
          <div
            class="bg-white p-4 rounded-xl border border-slate-200 border-l-4 border-l-blue-400 hover:shadow-md transition-all cursor-pointer group"
          >
            <div class="flex justify-between items-start mb-3">
              <Badge
                variant="outline"
                class="text-[0.6rem] font-bold border-slate-200 bg-slate-50/50"
              >
                {ticket.id}
              </Badge>
              {#if ticket.flag}
                <span class="text-xs">🚩</span>
              {/if}
            </div>
            <p
              class="text-[0.7rem] text-slate-600 leading-relaxed font-medium mb-4 line-clamp-2"
            >
              {ticket.description}
            </p>
            <div
              class="flex items-center justify-between mt-auto pt-2 border-t border-slate-50"
            >
              <div class="flex -space-x-2">
                <Avatar.Root
                  class="w-6 h-6 border-2 border-white shadow-sm font-bold"
                >
                  <Avatar.Fallback
                    class="bg-blue-100 text-blue-600 text-[0.6rem]"
                    >U</Avatar.Fallback
                  >
                </Avatar.Root>
              </div>
              <div class="h-1.5 w-12 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full bg-blue-400 rounded-full w-full"></div>
              </div>
            </div>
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
                <Badge
                  variant="destructive"
                  class="px-1 rounded text-[0.6rem] py-0"
                  >Open: {team.open}</Badge
                >
                <Badge
                  variant="secondary"
                  class="bg-yellow-500 text-white px-1 rounded text-[0.6rem] py-0 border-none hover:bg-yellow-600"
                  >In Progress: {team.inProgress}</Badge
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
      <table class="w-full text-xs text-center border-collapse">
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
