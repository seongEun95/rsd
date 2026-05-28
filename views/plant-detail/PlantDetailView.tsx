"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cardContainer, cardItem, pageVariants } from "@/lib/utils/motion";
import { plants } from "@/lib/mock/plants";
import { DetailHeader } from "./sections/DetailHeader";
import { DetailTabs, type DetailTab } from "./sections/DetailTabs";
import { LayoutMap } from "./sections/LayoutMap";
import { BasicInfoCard } from "./sections/BasicInfoCard";
import { PowerYieldCard } from "./sections/PowerYieldCard";
import { RealtimeChart } from "./sections/RealtimeChart";
import { HistoricalChart } from "./sections/HistoricalChart";
import { EnergyFlow } from "./sections/EnergyFlow";
import { ACPowerChart } from "./sections/ACPowerChart";
import { YieldAnalysisChart } from "./sections/YieldAnalysisChart";
import { YieldPerformanceChart } from "./sections/YieldPerformanceChart";

export function PlantDetailView({ plantId }: { plantId: string }) {
  const plant = plants.find((p) => p.id === plantId) ?? plants[0];
  const [tab, setTab] = useState<DetailTab>("overview");
  const [switchOn, setSwitchOn] = useState(plant.status === "online");

  return (
    <motion.section
      initial="initial"
      animate="enter"
      variants={pageVariants}
      className="flex flex-col gap-4"
    >
      <DetailHeader
        plant={plant}
        switchOn={switchOn}
        onSwitch={setSwitchOn}
      />

      <DetailTabs value={tab} onChange={setTab} />

      <motion.div
        variants={cardContainer}
        initial="initial"
        animate="enter"
        className="grid grid-cols-1 gap-4 lg:grid-cols-[6fr_4fr]"
      >
        <motion.div variants={cardItem} className="min-w-0">
          <LayoutMap />
        </motion.div>

        <div className="flex min-w-0 flex-col gap-4">
          <motion.div variants={cardItem}>
            <BasicInfoCard />
          </motion.div>
          <motion.div variants={cardItem}>
            <PowerYieldCard />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        variants={cardContainer}
        initial="initial"
        animate="enter"
        className="grid grid-cols-1 gap-4 lg:grid-cols-2"
      >
        <motion.div variants={cardItem} className="h-full">
          <RealtimeChart />
        </motion.div>
        <motion.div variants={cardItem} className="h-full">
          <HistoricalChart />
        </motion.div>

        <motion.div variants={cardItem} className="h-full">
          <EnergyFlow />
        </motion.div>
        <motion.div variants={cardItem} className="h-full">
          <ACPowerChart />
        </motion.div>

        <motion.div variants={cardItem} className="h-full">
          <YieldAnalysisChart />
        </motion.div>
        <motion.div variants={cardItem} className="h-full">
          <YieldPerformanceChart />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
