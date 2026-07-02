import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "hardhat-gas-reporter";


const config: HardhatUserConfig = {
  solidity: "0.8.28",
  gasReporter: {
    enabled: true,          // 是否启用报告，默认 false。建议通过环境变量控制
    currency: "USD",        // 显示法币成本的货币单位 (USD, EUR, CNY等)
    excludeContracts: ["MockToken"], // 可选：排除不需要统计的合约
  }
};

export default config;
