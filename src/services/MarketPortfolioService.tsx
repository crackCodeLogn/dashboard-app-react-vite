import axios, {AxiosInstance} from 'axios';
import {DataPacket} from "../assets/proto/generated/DataPacket.ts";

const HOST_URL: string = import.meta.env.VITE_HOST;
const PORTFOLIO_DATA_BASE_URL: string = `http://${HOST_URL}:40037`;
const PORTFOLIO_AGGR_MARKET_VALUATIONS_END_POINT: string = "/portfolio/market/valuations";
const PORTFOLIO_AGGR_MARKET_VALUATIONS_PLOT_END_POINT: string = "/portfolio/market/valuations/plot";
const PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_PLOT_END_POINT: string = "/portfolio/market/valuations/plot/account";
const PORTFOLIO_ACCOUNT_MARKET_DIVIDEND_VALUATIONS_END_POINT: string = "/portfolio/market/valuations/dividends";
const PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_SECTOR_END_POINT: string = "/portfolio/market/valuations/sector/account";
const PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_SECTOR_IMNT_END_POINT: string = "/portfolio/market/valuations/sector-imnt/account";
const PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_BEST_WORST_PERFORMERS_END_POINT: string = "/portfolio/market/valuations/best-worst/account";
const PORTFOLIO_ACCOUNT_MARKET_VALUATION_IMNT_END_POINT: string = "/portfolio/market/valuation/account";
const PORTFOLIO_NET_MARKET_VALUATION_OVERVIEW_METRIC_END_POINT: string = "/portfolio/market/valuations/net";
const PORTFOLIO_ACCOUNT_NET_MARKET_VALUATION_OVERVIEW_METRIC_END_POINT: string = "/portfolio/market/valuations/net/account";
const PORTFOLIO_MARKET_INFO_IMNTS_DIV_YIELD_SECTOR: string = "/portfolio/market/info/imnts/dividend-yield-sector";
const PORTFOLIO_MARKET_CORRELATION_MATRIX_WHOLE: string = "/portfolio/market/correlation/matrix";
const PORTFOLIO_MARKET_CORRELATION_MATRIX_ACCOUNT_TYPE: string = "/portfolio/market/correlation/matrix/";
const PORTFOLIO_MARKET_CORRELATION_MATRIX_SECTORS: string = "/portfolio/market/sector/correlation/matrix";
const PORTFOLIO_MARKET_CORRELATION_MATRIX_TARGETED: string = "/portfolio/market/correlation/matrix";
const PORTFOLIO_MARKET_NEWS_CORP_ACTIONS: string = "/portfolio/market/news/corp-actions";
const PORTFOLIO_MARKET_HEADING_GLANCE: string = "/portfolio/market/heading/glance";
const PORTFOLIO_MARKET_CORRELATION_ADHOC: string = "/portfolio/market/correlation/adhoc";
const PORTFOLIO_MARKET_OPTIMIZER_ADHOC: string = "/portfolio/market/optimizer";
const PORTFOLIO_MARKET_SELL_PNL: string = "/portfolio/market/sell/pnl";
const PORTFOLIO_MARKET_ALL_DIVIDENDS_RX: string = "/portfolio/market/dividends/all";
const PORTFOLIO_REGISTERED_ALL_CONTRIBUTIONS: string = "/portfolio/registered/usage/";
const PORTFOLIO_REFRESH: string = "/portfolio/reload/v2k";
const PORTFOLIO_BANKING: string = "/portfolio/banking?ccy=CAD";
const PORTFOLIO_EMERGENCY_FUND: string = "/portfolio/banking/emergency?ccy=CAD";


function generateApi(timeout: number, useProto: boolean): AxiosInstance {
  return axios.create({
    baseURL: PORTFOLIO_DATA_BASE_URL,
    timeout: timeout,
    responseType: useProto ? 'arraybuffer' : 'json',
    headers: {
      'Content-Type': useProto ? 'application/x-protobuf' : 'application/json',
      'Accept': useProto ? 'application/x-protobuf' : 'application/json',
    }
  })
}

async function fetch(timeout: number, useProto: boolean, endPoint: string, params: any = {}) {
  console.log(endPoint); // todo - remove post testing
  const api: AxiosInstance = generateApi(timeout, useProto);
  try {
    const response = await api.get(endPoint, {params});
    return response.data;
  } catch (error) {
    console.error('api err: ' + error);
    throw error;
  }
}

async function post(data: any, timeout: number, useProto: boolean, endPoint: string) {
  console.log(endPoint); // todo - remove post testing
  const api: AxiosInstance = generateApi(timeout, useProto);
  try {
    const response = await api.post(endPoint, data);
    return response.data;
  } catch (error) {
    console.error('api err: ' + error);
    throw error;
  }
}

export const fetchAggrMarketValuationsData = async (
  useDividends: boolean = false,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_AGGR_MARKET_VALUATIONS_END_POINT, {
    'divs': useDividends
  });
};

export const fetchAggrMarketValuationsPlotData = async (timeout: number = 3000,
                                                        useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_AGGR_MARKET_VALUATIONS_PLOT_END_POINT);
};

export const fetchAccountMarketValuationsPlotData = async (
  accountType: string,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_PLOT_END_POINT, {
    'accountType': accountType
  });
};

export const fetchAccountMarketDividendValuationsData = async (
  accountType: string,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_ACCOUNT_MARKET_DIVIDEND_VALUATIONS_END_POINT, {
    'accountType': accountType
  });
};

export const fetchAccountMarketSectorValuationsData = async (
  accountType: string,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_SECTOR_END_POINT, {
    'accountType': accountType
  });
};

export const fetchAccountMarketSectorImntValuationsData = async (
  accountType: string,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_SECTOR_IMNT_END_POINT, {
    'accountType': accountType
  });
};

export const fetchAccountMarketValuationsBestAndWorstPerformersData = async (
  accountType: string,
  n: number = 10,
  useDividends: boolean = false,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_ACCOUNT_MARKET_VALUATIONS_BEST_WORST_PERFORMERS_END_POINT, {
    'accountType': accountType,
    'n': n,
    'divs': useDividends
  });
};

export const fetchAccountMarketImntValuationData = async (
  imnt: string,
  accountType: string,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_ACCOUNT_MARKET_VALUATION_IMNT_END_POINT, {
    'imnt': imnt,
    'accountType': accountType
  });
};

export const fetchDividendYieldAndSectorForAllImnts = async (
  timeout: number = 30000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_MARKET_INFO_IMNTS_DIV_YIELD_SECTOR);
};

export const fetchNetMarketValuationOverviewMetricData = async (
  useDividends: boolean = false,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_NET_MARKET_VALUATION_OVERVIEW_METRIC_END_POINT, {
    'divs': useDividends
  });
};

export const fetchAccountNetMarketValuationOverviewMetricData = async (
  accountType: string,
  useDividends: boolean = false,
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_ACCOUNT_NET_MARKET_VALUATION_OVERVIEW_METRIC_END_POINT, {
    'accountType': accountType,
    'divs': useDividends
  });
};

export const fetchCorrelationMatrixForPortfolio = async (
  timeout: number = 3000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_MARKET_CORRELATION_MATRIX_WHOLE, {});
};

export const fetchCorrelationMatrixForAccountType = async (
  accountType: string,
  timeout: number = 30000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_MARKET_CORRELATION_MATRIX_ACCOUNT_TYPE + accountType);
};

export const fetchCorrelationMatrixForSectors = async (
  timeout: number = 30000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_MARKET_CORRELATION_MATRIX_SECTORS);
};

export const fetchCorrelationMatrixForSelectedInstruments = async (
  dataPacket: DataPacket,
  timeout: number = 30000,
  useProto: boolean = true) => {
  return post(dataPacket.serializeBinary(), timeout, useProto, PORTFOLIO_MARKET_CORRELATION_MATRIX_TARGETED);
};

export const fetchCorrelation = async (
  imnt1: string,
  imnt2: string,
  timeout: number = 30000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_MARKET_CORRELATION_ADHOC, {
    'imnt1': imnt1,
    'imnt2': imnt2
  });
};

export const invokePortfolioOptimizer = async (
  accountType: string,
  targetBeta: number,
  minYield: number,
  maxPe: number,
  maxVol: number,
  newCash: number,
  forceCash: number,
  objectiveMode: string,
  ignoreImnts: string,
  forceImnts: string,
  imntsScope: string,
  timeout: number = 300000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, `${PORTFOLIO_MARKET_OPTIMIZER_ADHOC}/${accountType}`, {
    'targetBeta': targetBeta,
    'minYield': minYield,
    'maxPe': maxPe,
    'maxVol': maxVol,
    'newCash': newCash,
    'forceCash': forceCash,
    'objectiveMode': objectiveMode,
    'ignoreImnts': ignoreImnts,
    'forceImnts': forceImnts,
    'imntsScope': imntsScope
  });
};


export const fetchSellPnl = async (
  accountType: string,
  timeout: number = 30000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto,
    accountType.length === 0
      ? PORTFOLIO_MARKET_SELL_PNL
      : `${PORTFOLIO_MARKET_SELL_PNL}/${accountType}`);
};


export const fetchNewsCorporateActions = async (
  timeout: number = 10000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_MARKET_NEWS_CORP_ACTIONS);
};

export const fetchHeadingAtAGlance = async (
  timeout: number = 10000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_MARKET_HEADING_GLANCE);
};

export const performRefresh = async (
  hardRefresh: boolean = false,
  timeout: number = 300000,
  useProto: boolean = false) => {

  return fetch(timeout, useProto, PORTFOLIO_REFRESH, {
    'hardRefresh': hardRefresh
  });
}

export const fetchAllDividends = async (
  timeout: number = 30000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto,
    PORTFOLIO_MARKET_ALL_DIVIDENDS_RX);
};

export const fetchAllRegisteredContributions = async (
  accountType: string,
  timeout: number = 30000,
  useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_REGISTERED_ALL_CONTRIBUTIONS + accountType);
};

export const fetchBankingData = async (timeout: number = 3000,
                                       useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_BANKING);
};

export const fetchEmergencyFund = async (timeout: number = 3000,
                                         useProto: boolean = true) => {
  return fetch(timeout, useProto, PORTFOLIO_EMERGENCY_FUND);
};