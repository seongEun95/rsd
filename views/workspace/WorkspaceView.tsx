"use client";

import { motion } from "framer-motion";
import { cardContainer, pageVariants } from "@/lib/utils/motion";
import { WorkspaceHeader } from "./sections/WorkspaceHeader";
import { YieldStatistics } from "./sections/YieldStatistics";
import { AlarmStatistics } from "./sections/AlarmStatistics";
import { EnvironmentStats } from "./sections/EnvironmentStats";
import { LowPerformanceDevices } from "./sections/LowPerformanceDevices";
import { SimDataAlerts } from "./sections/SimDataAlerts";
import { OfflineDevices } from "./sections/OfflineDevices";
import { FrequentAlarms } from "./sections/FrequentAlarms";
import { GatewayReminder } from "./sections/GatewayReminder";
import { PlantComparison } from "./sections/PlantComparison";

export function WorkspaceView() {
  return (
    <motion.section
      initial="initial"
      animate="enter"
      variants={pageVariants}
      className="flex flex-col gap-4"
    >
      <WorkspaceHeader />

      <motion.div
        variants={cardContainer}
        initial="initial"
        animate="enter"
        className="grid grid-cols-1 gap-4 xl:grid-cols-12"
      >
        <div className="xl:col-span-5">
          <YieldStatistics />
        </div>
        <div className="xl:col-span-3">
          <AlarmStatistics />
        </div>
        <div className="xl:col-span-4">
          <EnvironmentStats />
        </div>

        <div className="xl:col-span-4">
          <LowPerformanceDevices />
        </div>
        <div className="xl:col-span-4">
          <SimDataAlerts />
        </div>
        <div className="xl:col-span-4">
          <OfflineDevices />
        </div>

        <div className="xl:col-span-4">
          <FrequentAlarms />
        </div>
        <div className="xl:col-span-4">
          <GatewayReminder />
        </div>
        <div className="xl:col-span-4">
          <PlantComparison />
        </div>
      </motion.div>
    </motion.section>
  );
}
