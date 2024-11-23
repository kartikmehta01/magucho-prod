// import styles from "../AvailableCars.module.scss";

// interface TabSelectorProps {
//   availableTabs: ("multi-day" | "time-slot")[];
//   selectedTab: "multi-day" | "time-slot";
//   onTabSelect: (tab: "multi-day" | "time-slot") => void;
// }

// export const TabSelector = ({ availableTabs, selectedTab, onTabSelect }: TabSelectorProps) => (
//   <div className={styles.buttons}>
//     {availableTabs.map((tab) => (
//       <div
//         key={tab}
//         className={styles.button}
//         onClick={() => onTabSelect(tab)}
//         style={{
//           backgroundColor: selectedTab === tab ? "#3e515e" : "#171716",
//           cursor: "pointer",
//         }}
//       >
//         {tab === "multi-day" ? "Long Test Drive" : "Short Test Drive"}
//       </div>
//     ))}
//   </div>
// ); 