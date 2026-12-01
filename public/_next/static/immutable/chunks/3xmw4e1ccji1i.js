;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="ee29a70c-8198-a383-cf40-776d6f7d86b7")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,238368,e=>{"use strict";var t=e.i(236243),o=e.i(530227),a=e.i(176207),n=e.i(270304),i=e.i(164776),r=e.i(920107),s=e.i(306524),c=e.i(814022),d=e.i(600746),l=e.i(194513);let u={getGasPriceInEther:(e,t)=>Number(t*e)/1e18,getGasPriceInUSD(e,t,o){let n=u.getGasPriceInEther(t,o);return a.f.bigNumber(e).times(n).toNumber()},getPriceImpact({sourceTokenAmount:e,sourceTokenPriceInUSD:t,toTokenPriceInUSD:o,toTokenAmount:n}){let i=a.f.bigNumber(e).times(t),r=a.f.bigNumber(n).times(o);return i.minus(r).div(i).times(100).toNumber()},getMaxSlippage(e,t){let o=a.f.bigNumber(e).div(100);return a.f.multiply(t,o).toNumber()},getProviderFee:(e,t=.0085)=>a.f.bigNumber(e).times(t).toString(),isInsufficientNetworkTokenForGas:(e,t)=>!!a.f.bigNumber(e).eq(0)||a.f.bigNumber(a.f.bigNumber(t||"0")).gt(e),isInsufficientSourceTokenForSwap(e,t,o){let n=o?.find(e=>e.address===t)?.quantity?.numeric;return a.f.bigNumber(n||"0").lt(e)}};var g=e.i(153113),m=e.i(328175),T=e.i(184584),p=e.i(578453),k=e.i(726463),f=e.i(318587),w=e.i(135998),h=e.i(555544),A=e.i(91297);let S={initializing:!1,initialized:!1,loadingPrices:!1,loadingQuote:!1,loadingApprovalTransaction:!1,loadingBuildTransaction:!1,loadingTransaction:!1,switchingTokens:!1,fetchError:!1,approvalTransaction:void 0,swapTransaction:void 0,transactionError:void 0,sourceToken:void 0,sourceTokenAmount:"",sourceTokenPriceInUSD:0,toToken:void 0,toTokenAmount:"",toTokenPriceInUSD:0,networkPrice:"0",networkBalanceInUSD:"0",networkTokenSymbol:"",inputError:void 0,slippage:c.W.CONVERT_SLIPPAGE_TOLERANCE,tokens:void 0,popularTokens:void 0,suggestedTokens:void 0,foundTokens:void 0,myTokensWithBalance:void 0,tokensPriceMap:{},gasFee:"0",gasPriceInUSD:0,priceImpact:void 0,maxSlippage:void 0,providerFee:void 0},b=(0,t.s)({...S}),P={state:b,subscribe:e=>(0,t.i)(b,()=>e(b)),subscribeKey:(e,t)=>(0,o.T)(b,e,t),getParams(){let e=p.f.state.activeChain,t=p.f.getAccountData(e)?.caipAddress??p.f.state.activeCaipAddress,o=d.f.getPlainAddress(t),i=(0,s.f)(),r=f.f.getConnectorId(p.f.state.activeChain);if(!o)throw Error("No address found to swap the tokens from.");let c=!b.toToken?.address||!b.toToken?.decimals,l=!b.sourceToken?.address||!b.sourceToken?.decimals||!a.f.bigNumber(b.sourceTokenAmount).gt(0),u=!b.sourceTokenAmount;return{networkAddress:i,fromAddress:o,fromCaipAddress:t,sourceTokenAddress:b.sourceToken?.address,toTokenAddress:b.toToken?.address,toTokenAmount:b.toTokenAmount,toTokenDecimals:b.toToken?.decimals,sourceTokenAmount:b.sourceTokenAmount,sourceTokenDecimals:b.sourceToken?.decimals,invalidToToken:c,invalidSourceToken:l,invalidSourceTokenAmount:u,availableToSwap:t&&!c&&!l&&!u,isAuthConnector:r===n.f.CONNECTOR_ID.AUTH}},async setSourceToken(e){if(!e){b.sourceToken=e,b.sourceTokenAmount="",b.sourceTokenPriceInUSD=0;return}b.sourceToken=e,await v.setTokenPrice(e.address,"sourceToken")},setSourceTokenAmount(e){b.sourceTokenAmount=e},async setToToken(e){if(!e){b.toToken=e,b.toTokenAmount="",b.toTokenPriceInUSD=0;return}b.toToken=e,await v.setTokenPrice(e.address,"toToken")},setToTokenAmount(e){b.toTokenAmount=e?a.f.toFixed(e,6):""},async setTokenPrice(e,t){let o=b.tokensPriceMap[e]||0;o||(b.loadingPrices=!0,o=await v.getAddressPrice(e)),"sourceToken"===t?b.sourceTokenPriceInUSD=o:"toToken"===t&&(b.toTokenPriceInUSD=o),b.loadingPrices&&(b.loadingPrices=!1),v.getParams().availableToSwap&&!b.switchingTokens&&v.swapTokens()},async switchTokens(){if(!b.initializing&&b.initialized&&!b.switchingTokens){b.switchingTokens=!0;try{let e=b.toToken?{...b.toToken}:void 0,t=b.sourceToken?{...b.sourceToken}:void 0,o=e&&""===b.toTokenAmount?"1":b.toTokenAmount;v.setSourceTokenAmount(o),v.setToTokenAmount(""),await v.setSourceToken(e),await v.setToToken(t),b.switchingTokens=!1,v.swapTokens()}catch(e){throw b.switchingTokens=!1,e}}},resetState(){b.myTokensWithBalance=S.myTokensWithBalance,b.tokensPriceMap=S.tokensPriceMap,b.initialized=S.initialized,b.initializing=S.initializing,b.switchingTokens=S.switchingTokens,b.sourceToken=S.sourceToken,b.sourceTokenAmount=S.sourceTokenAmount,b.sourceTokenPriceInUSD=S.sourceTokenPriceInUSD,b.toToken=S.toToken,b.toTokenAmount=S.toTokenAmount,b.toTokenPriceInUSD=S.toTokenPriceInUSD,b.networkPrice=S.networkPrice,b.networkTokenSymbol=S.networkTokenSymbol,b.networkBalanceInUSD=S.networkBalanceInUSD,b.inputError=S.inputError},resetValues(){let{networkAddress:e}=v.getParams(),t=b.tokens?.find(t=>t.address===e);v.setSourceToken(t),v.setToToken(void 0)},getApprovalLoadingState:()=>b.loadingApprovalTransaction,clearError(){b.transactionError=void 0},async initializeState(){if(!b.initializing){if(b.initializing=!0,!b.initialized)try{await v.fetchTokens(),b.initialized=!0}catch(e){b.initialized=!1,A.f.showError("Failed to initialize swap"),h.f.goBack()}b.initializing=!1}},async fetchTokens(){let{networkAddress:e}=v.getParams();await v.getNetworkTokenPrice(),await v.getMyTokensWithBalance();let t=b.myTokensWithBalance?.find(t=>t.address===e);t&&(b.networkTokenSymbol=t.symbol,v.setSourceToken(t),v.setSourceTokenAmount("0"))},async getTokenList(){let e=p.f.state.activeCaipNetwork?.caipNetworkId;if(b.caipNetworkId!==e||!b.tokens)try{b.tokensLoading=!0;let t=await l.f.getTokenList(e);b.tokens=t,b.caipNetworkId=e,b.popularTokens=t.sort((e,t)=>e.symbol<t.symbol?-1:+(e.symbol>t.symbol));let o=(e&&c.W.SUGGESTED_TOKENS_BY_CHAIN?.[e]||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e),a=(c.W.SWAP_SUGGESTED_TOKENS||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e).filter(e=>!o.some(t=>t.address===e.address));b.suggestedTokens=[...o,...a]}catch(e){b.tokens=[],b.popularTokens=[],b.suggestedTokens=[]}finally{b.tokensLoading=!1}},async getAddressPrice(e){let t=b.tokensPriceMap[e];if(t)return t;let o=await T.f.fetchTokenPrice({addresses:[e]}),a=o?.fungibles||[],n=[...b.tokens||[],...b.myTokensWithBalance||[]],i=n?.find(t=>t.address===e)?.symbol,r=parseFloat((a.find(e=>e.symbol.toLowerCase()===i?.toLowerCase())?.price||0).toString());return b.tokensPriceMap[e]=r,r},async getNetworkTokenPrice(){let{networkAddress:e}=v.getParams(),t=await T.f.fetchTokenPrice({addresses:[e]}).catch(()=>(A.f.showError("Failed to fetch network token price"),{fungibles:[]})),o=t.fungibles?.[0],a=o?.price.toString()||"0";b.tokensPriceMap[e]=parseFloat(a),b.networkTokenSymbol=o?.symbol||"",b.networkPrice=a},async getMyTokensWithBalance(e){let t=await r.f.getMyTokensWithBalance({forceUpdate:e,caipNetwork:p.f.state.activeCaipNetwork,address:p.f.getAccountData()?.address}),o=l.f.mapBalancesToSwapTokens(t);o&&(await v.getInitialGasPrice(),v.setBalances(o))},setBalances(e){let{networkAddress:t}=v.getParams(),o=p.f.state.activeCaipNetwork;if(!o)return;let n=e.find(e=>e.address===t);e.forEach(e=>{b.tokensPriceMap[e.address]=e.price||0}),b.myTokensWithBalance=e.filter(e=>e.address.startsWith(o.caipNetworkId)),b.networkBalanceInUSD=n?a.f.multiply(n.quantity.numeric,n.price).toString():"0"},async getInitialGasPrice(){let e=await l.f.fetchGasPrice();if(!e)return{gasPrice:null,gasPriceInUSD:null};switch(p.f.state?.activeCaipNetwork?.chainNamespace){case n.f.CHAIN.SOLANA:return b.gasFee=e.standard??"0",b.gasPriceInUSD=a.f.multiply(e.standard,b.networkPrice).div(1e9).toNumber(),{gasPrice:BigInt(b.gasFee),gasPriceInUSD:Number(b.gasPriceInUSD)};case n.f.CHAIN.EVM:default:let t=e.standard??"0",o=BigInt(t),i=BigInt(15e4),r=u.getGasPriceInUSD(b.networkPrice,i,o);return b.gasFee=t,b.gasPriceInUSD=r,{gasPrice:o,gasPriceInUSD:r}}},async swapTokens(){let e=p.f.getAccountData()?.address,t=b.sourceToken,o=b.toToken,n=a.f.bigNumber(b.sourceTokenAmount).gt(0);if(n||v.setToTokenAmount(""),!o||!t||b.loadingPrices||!n||!e)return;b.loadingQuote=!0;let i=a.f.bigNumber(b.sourceTokenAmount).times(10**t.decimals).round(0).toFixed(0);try{let n=await T.f.fetchSwapQuote({userAddress:e,from:t.address,to:o.address,gasPrice:b.gasFee,amount:i.toString()});b.loadingQuote=!1;let r=n?.quotes?.[0]?.toAmount;if(!r)return void m.f.open({displayMessage:"Incorrect amount",debugMessage:"Please enter a valid amount"},"error");let s=a.f.bigNumber(r).div(10**o.decimals).toString();v.setToTokenAmount(s),v.hasInsufficientToken(b.sourceTokenAmount,t.address)?b.inputError="Insufficient balance":(b.inputError=void 0,v.setTransactionDetails())}catch(t){let e=await l.f.handleSwapError(t);b.loadingQuote=!1,b.inputError=e||"Insufficient balance"}},async getTransaction(){let{fromCaipAddress:e,availableToSwap:t}=v.getParams(),o=b.sourceToken,a=b.toToken;if(e&&t&&o&&a&&!b.loadingQuote)try{let t;return b.loadingBuildTransaction=!0,t=await l.f.fetchSwapAllowance({userAddress:e,tokenAddress:o.address,sourceTokenAmount:b.sourceTokenAmount,sourceTokenDecimals:o.decimals})?await v.createSwapTransaction():await v.createAllowanceTransaction(),b.loadingBuildTransaction=!1,b.fetchError=!1,t}catch(e){h.f.goBack(),A.f.showError("Failed to check allowance"),b.loadingBuildTransaction=!1,b.approvalTransaction=void 0,b.swapTransaction=void 0,b.fetchError=!0;return}},async createAllowanceTransaction(){let{fromCaipAddress:e,sourceTokenAddress:t,toTokenAddress:o}=v.getParams();if(e&&o){if(!t)throw Error("createAllowanceTransaction - No source token address found.");try{let a=await T.f.generateApproveCalldata({from:t,to:o,userAddress:e}),n=d.f.getPlainAddress(a.tx.from);if(!n)throw Error("SwapController:createAllowanceTransaction - address is required");let i={data:a.tx.data,to:n,gasPrice:BigInt(a.tx.eip155.gasPrice),value:BigInt(a.tx.value),toAmount:b.toTokenAmount};return b.swapTransaction=void 0,b.approvalTransaction={data:i.data,to:i.to,gasPrice:i.gasPrice,value:i.value,toAmount:i.toAmount},{data:i.data,to:i.to,gasPrice:i.gasPrice,value:i.value,toAmount:i.toAmount}}catch(e){h.f.goBack(),A.f.showError("Failed to create approval transaction"),b.approvalTransaction=void 0,b.swapTransaction=void 0,b.fetchError=!0;return}}},async createSwapTransaction(){let{networkAddress:e,fromCaipAddress:t,sourceTokenAmount:o}=v.getParams(),a=b.sourceToken,n=b.toToken;if(!t||!o||!a||!n)return;let i=k.f.parseUnits(o,a.decimals)?.toString();try{let o=a.address===e,r=await T.f.generateSwapCalldata({userAddress:t,from:a.address,to:n.address,amount:i,disableEstimate:!0}),s=BigInt(r.tx.eip155.gas),c=BigInt(r.tx.eip155.gasPrice);if(o&&i){let o=b.myTokensWithBalance?.find(t=>t.address===e);if(o){let e=parseInt(o.quantity.decimals,10),d=k.f.parseUnits(o.quantity.numeric,e)??0n,l=s*c;if(BigInt(i)+l>d){let e=d>l?d-l:0n;e>0n&&(r=await T.f.generateSwapCalldata({userAddress:t,from:a.address,to:n.address,amount:e.toString(),disableEstimate:!0}),i=e.toString(),s=BigInt(r.tx.eip155.gas),c=BigInt(r.tx.eip155.gasPrice))}}}let l=d.f.getPlainAddress(r.tx.to);if(!l)throw Error("SwapController:createSwapTransaction - address is required");let g={data:r.tx.data,to:l,gas:s,gasPrice:c,value:o?BigInt(i??"0"):BigInt("0"),toAmount:b.toTokenAmount};return b.gasPriceInUSD=u.getGasPriceInUSD(b.networkPrice,s,c),b.approvalTransaction=void 0,b.swapTransaction=g,g}catch(e){h.f.goBack(),A.f.showError("Failed to create transaction"),b.approvalTransaction=void 0,b.swapTransaction=void 0,b.fetchError=!0;return}},onEmbeddedWalletApprovalSuccess(){A.f.showLoading("Approve limit increase in your wallet"),h.f.replace("SwapPreview")},async sendTransactionForApproval(e){let{fromAddress:t,isAuthConnector:o}=v.getParams();b.loadingApprovalTransaction=!0,o?h.f.pushTransactionStack({onSuccess:v.onEmbeddedWalletApprovalSuccess}):A.f.showLoading("Approve limit increase in your wallet");try{await k.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:n.f.CHAIN.EVM}),await v.swapTokens(),await v.getTransaction(),b.approvalTransaction=void 0,b.loadingApprovalTransaction=!1}catch(e){b.transactionError=e?.displayMessage,b.loadingApprovalTransaction=!1,A.f.showError(e?.displayMessage||"Transaction error"),w.f.sendEvent({type:"track",event:"SWAP_APPROVAL_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:p.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:v.state.sourceToken?.symbol||"",swapToToken:v.state.toToken?.symbol||"",swapFromAmount:v.state.sourceTokenAmount||"",swapToAmount:v.state.toTokenAmount||"",isSmartAccount:(0,s.P)(n.f.CHAIN.EVM)===i.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}},async sendTransactionForSwap(e){if(!e)return;let{fromAddress:t,toTokenAmount:o,isAuthConnector:r}=v.getParams();b.loadingTransaction=!0;let c=`Swapping ${b.sourceToken?.symbol} to ${a.f.formatNumberToLocalString(o,3)} ${b.toToken?.symbol}`,d=`Swapped ${b.sourceToken?.symbol} to ${a.f.formatNumberToLocalString(o,3)} ${b.toToken?.symbol}`;r?h.f.pushTransactionStack({onSuccess(){h.f.replace("Account"),A.f.showLoading(c),P.resetState()}}):A.f.showLoading("Confirm transaction in your wallet");try{let o=[b.sourceToken?.address,b.toToken?.address].join(","),a=await k.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:n.f.CHAIN.EVM});return b.loadingTransaction=!1,A.f.showSuccess(d),w.f.sendEvent({type:"track",event:"SWAP_SUCCESS",properties:{network:p.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:v.state.sourceToken?.symbol||"",swapToToken:v.state.toToken?.symbol||"",swapFromAmount:v.state.sourceTokenAmount||"",swapToAmount:v.state.toTokenAmount||"",isSmartAccount:(0,s.P)(n.f.CHAIN.EVM)===i.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),P.resetState(),r||h.f.replace("Account"),P.getMyTokensWithBalance(o),a}catch(e){b.transactionError=e?.displayMessage,b.loadingTransaction=!1,A.f.showError(e?.displayMessage||"Transaction error"),w.f.sendEvent({type:"track",event:"SWAP_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:p.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:v.state.sourceToken?.symbol||"",swapToToken:v.state.toToken?.symbol||"",swapFromAmount:v.state.sourceTokenAmount||"",swapToAmount:v.state.toTokenAmount||"",isSmartAccount:(0,s.P)(n.f.CHAIN.EVM)===i.P.ACCOUNT_TYPES.SMART_ACCOUNT}});return}},hasInsufficientToken:(e,t)=>u.isInsufficientSourceTokenForSwap(e,t,b.myTokensWithBalance),setTransactionDetails(){let{toTokenAddress:e,toTokenDecimals:t}=v.getParams();e&&t&&(b.gasPriceInUSD=u.getGasPriceInUSD(b.networkPrice,BigInt(b.gasFee),BigInt(15e4)),b.priceImpact=u.getPriceImpact({sourceTokenAmount:b.sourceTokenAmount,sourceTokenPriceInUSD:b.sourceTokenPriceInUSD,toTokenPriceInUSD:b.toTokenPriceInUSD,toTokenAmount:b.toTokenAmount}),b.maxSlippage=u.getMaxSlippage(b.slippage,b.toTokenAmount),b.providerFee=u.getProviderFee(b.sourceTokenAmount))}},v=(0,g.O)(P);e.s(["f",0,v],238368)},270348,e=>{"use strict";e.i(195126);var t=e.i(641449),o=e.i(165520);e.i(775353);var a=e.i(772072);e.i(409804),e.i(670747),e.i(110461),e.i(422323),e.i(175988);var n=e.i(874107),i=e.i(468412),r=e.i(285836);let s=r.m`
  button {
    display: block;
    display: flex;
    align-items: center;
    padding: ${({spacing:e})=>e[1]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color;
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[32]};
  }

  wui-image {
    border-radius: ${({borderRadius:e})=>e[32]};
  }

  wui-text {
    padding-left: ${({spacing:e})=>e[1]};
    padding-right: ${({spacing:e})=>e[1]};
  }

  .left-icon-container {
    width: 24px;
    height: 24px;
    justify-content: center;
    align-items: center;
  }

  .left-image-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .chain-image {
    position: absolute;
    border: 1px solid ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='lg'] {
    height: 32px;
  }

  button[data-size='md'] {
    height: 28px;
  }

  button[data-size='sm'] {
    height: 24px;
  }

  button[data-size='lg'] .token-image {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] .token-image {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] .token-image {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] .left-icon-container {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] .left-icon-container {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] .left-icon-container {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] .chain-image {
    width: 12px;
    height: 12px;
    bottom: 2px;
    right: -4px;
  }

  button[data-size='md'] .chain-image {
    width: 10px;
    height: 10px;
    bottom: 2px;
    right: -4px;
  }

  button[data-size='sm'] .chain-image {
    width: 8px;
    height: 8px;
    bottom: 2px;
    right: -3px;
  }

  /* -- Focus states --------------------------------------------------- */
  button:focus-visible:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    box-shadow: 0 0 0 4px ${({tokens:e})=>e.core.foregroundAccent040};
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) {
    button:hover:enabled,
    button:active:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    }
  }

  /* -- Disabled states --------------------------------------------------- */
  button:disabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    opacity: 0.5;
  }
`;var c=function(e,t,o,a){var n,i=arguments.length,r=i<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,o):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,o,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(i<3?n(r):i>3?n(t,o,r):n(t,o))||r);return i>3&&r&&Object.defineProperty(t,o,r),r};let d={lg:"lg-regular",md:"lg-regular",sm:"md-regular"},l={lg:"lg",md:"md",sm:"sm"},u=class extends t.f{constructor(){super(...arguments),this.size="md",this.disabled=!1,this.text="",this.loading=!1}render(){return this.loading?o.c` <wui-flex alignItems="center" gap="01" padding="01">
        <wui-shimmer width="20px" height="20px"></wui-shimmer>
        <wui-shimmer width="32px" height="18px" borderRadius="4xs"></wui-shimmer>
      </wui-flex>`:o.c`
      <button ?disabled=${this.disabled} data-size=${this.size}>
        ${this.imageTemplate()} ${this.textTemplate()}
      </button>
    `}imageTemplate(){if(this.imageSrc&&this.chainImageSrc)return o.c`<wui-flex class="left-image-container">
        <wui-image src=${this.imageSrc} class="token-image"></wui-image>
        <wui-image src=${this.chainImageSrc} class="chain-image"></wui-image>
      </wui-flex>`;if(this.imageSrc)return o.c`<wui-image src=${this.imageSrc} class="token-image"></wui-image>`;let e=l[this.size];return o.c`<wui-flex class="left-icon-container">
      <wui-icon size=${e} name="networkPlaceholder"></wui-icon>
    </wui-flex>`}textTemplate(){let e=d[this.size];return o.c`<wui-text color="primary" variant=${e}
      >${this.text}</wui-text
    >`}};u.styles=[n.e,n.j,s],c([(0,a.f)()],u.prototype,"size",void 0),c([(0,a.f)()],u.prototype,"imageSrc",void 0),c([(0,a.f)()],u.prototype,"chainImageSrc",void 0),c([(0,a.f)({type:Boolean})],u.prototype,"disabled",void 0),c([(0,a.f)()],u.prototype,"text",void 0),c([(0,a.f)({type:Boolean})],u.prototype,"loading",void 0),u=c([(0,i.f)("wui-token-button")],u),e.s([],270348)}]);

//# debugId=ee29a70c-8198-a383-cf40-776d6f7d86b7