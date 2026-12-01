;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="a65c341a-4528-b9ce-b4b0-d7d75b3f3b8b")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,684725,e=>{"use strict";e.i(195126);var t=e.i(641449),i=e.i(165520);e.i(775353);var r=e.i(601908);e.i(783601);var o=e.i(628850),a=e.i(453340),n=e.i(578453),s=e.i(600746),c=e.i(555544),l=e.i(91297),u=e.i(46519),d=e.i(306524);e.i(186259);var w=e.i(381872),p=e.i(468412),f=t,h=e.i(772072);e.i(409804),e.i(670747),e.i(422323),e.i(175988);var m=e.i(874107),g=e.i(285836);let b=g.m`
  button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({spacing:e})=>e[4]};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[3]};
    border: none;
    padding: ${({spacing:e})=>e[3]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color;
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  button:hover:enabled,
  button:active:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
  }

  wui-text {
    flex: 1;
    color: ${({tokens:e})=>e.theme.textSecondary};
  }

  wui-flex {
    width: auto;
    display: flex;
    align-items: center;
    gap: ${({spacing:e})=>e["01"]};
  }

  wui-icon {
    color: ${({tokens:e})=>e.theme.iconDefault};
  }

  .network-icon {
    position: relative;
    width: 20px;
    height: 20px;
    border-radius: ${({borderRadius:e})=>e[4]};
    overflow: hidden;
    margin-left: -8px;
  }

  .network-icon:first-child {
    margin-left: 0px;
  }

  .network-icon:after {
    position: absolute;
    inset: 0;
    content: '';
    display: block;
    height: 100%;
    width: 100%;
    border-radius: ${({borderRadius:e})=>e[4]};
    box-shadow: inset 0 0 0 1px ${({tokens:e})=>e.core.glass010};
  }
`;var k=function(e,t,i,r){var o,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,i,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(n=(a<3?o(n):a>3?o(t,i,n):o(t,i))||n);return a>3&&n&&Object.defineProperty(t,i,n),n};let v=class extends f.f{constructor(){super(...arguments),this.networkImages=[""],this.text=""}render(){return i.c`
      <button>
        <wui-text variant="md-regular" color="inherit">${this.text}</wui-text>
        <wui-flex>
          ${this.networksTemplate()}
          <wui-icon name="chevronRight" size="sm" color="inherit"></wui-icon>
        </wui-flex>
      </button>
    `}networksTemplate(){let e=this.networkImages.slice(0,5);return i.c` <wui-flex class="networks">
      ${e?.map(e=>i.c` <wui-flex class="network-icon"> <wui-image src=${e}></wui-image> </wui-flex>`)}
    </wui-flex>`}};v.styles=[m.e,m.j,b],k([(0,h.f)({type:Array})],v.prototype,"networkImages",void 0),k([(0,h.f)()],v.prototype,"text",void 0),v=k([(0,p.f)("wui-compatible-network")],v),e.i(901015),e.i(191182),e.i(58624);var y=e.i(164776);let x=g.m`
  wui-compatible-network {
    margin-top: ${({spacing:e})=>e["4"]};
    width: 100%;
  }

  wui-qr-code {
    width: unset !important;
    height: unset !important;
  }

  wui-icon {
    align-items: normal;
  }
`;var $=function(e,t,i,r){var o,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,i,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(n=(a<3?o(n):a>3?o(t,i,n):o(t,i))||n);return a>3&&n&&Object.defineProperty(t,i,n),n};let C=class extends t.f{constructor(){super(),this.unsubscribe=[],this.address=n.f.getAccountData()?.address,this.profileName=n.f.getAccountData()?.profileName,this.network=n.f.state.activeCaipNetwork,this.unsubscribe.push(n.f.subscribeChainProp("accountState",e=>{e?(this.address=e.address,this.profileName=e.profileName):l.f.showError("Account not found")}),n.f.subscribeKey("activeCaipNetwork",e=>{e?.id&&(this.network=e)}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){if(!this.address)throw Error("w3m-wallet-receive-view: No account provided");let e=a.f.getNetworkImage(this.network);return i.c` <wui-flex
      flexDirection="column"
      .padding=${["0","4","4","4"]}
      alignItems="center"
    >
      <wui-chip-button
        data-testid="receive-address-copy-button"
        @click=${this.onCopyClick.bind(this)}
        text=${w.f.getTruncateString({string:this.profileName||this.address||"",charsStart:this.profileName?18:4,charsEnd:4*!this.profileName,truncate:this.profileName?"end":"middle"})}
        icon="copy"
        size="sm"
        imageSrc=${e||""}
        variant="gray"
      ></wui-chip-button>
      <wui-flex
        flexDirection="column"
        .padding=${["4","0","0","0"]}
        alignItems="center"
        gap="4"
      >
        <wui-qr-code
          size=${232}
          theme=${u.f.state.themeMode}
          uri=${this.address}
          ?arenaClear=${!0}
          color=${(0,o.f)(u.f.state.themeVariables["--apkt-qr-color"]??u.f.state.themeVariables["--w3m-qr-color"])}
          data-testid="wui-qr-code"
        ></wui-qr-code>
        <wui-text variant="lg-regular" color="primary" align="center">
          Copy your address or scan this QR code
        </wui-text>
        <wui-button @click=${this.onCopyClick.bind(this)} size="sm" variant="neutral-secondary">
          <wui-icon slot="iconLeft" size="sm" color="inherit" name="copy"></wui-icon>
          <wui-text variant="md-regular" color="inherit">Copy address</wui-text>
        </wui-button>
      </wui-flex>
      ${this.networkTemplate()}
    </wui-flex>`}networkTemplate(){let e=n.f.getAllRequestedCaipNetworks(),t=n.f.checkIfSmartAccountEnabled(),r=n.f.state.activeCaipNetwork,o=e.filter(e=>e?.chainNamespace===r?.chainNamespace);if((0,d.P)(r?.chainNamespace)===y.P.ACCOUNT_TYPES.SMART_ACCOUNT&&t)return r?i.c`<wui-compatible-network
        @click=${this.onReceiveClick.bind(this)}
        text="Only receive assets on this network"
        .networkImages=${[a.f.getNetworkImage(r)??""]}
      ></wui-compatible-network>`:null;let s=(o?.filter(e=>e?.assets?.imageId)?.slice(0,5)).map(a.f.getNetworkImage).filter(Boolean);return i.c`<wui-compatible-network
      @click=${this.onReceiveClick.bind(this)}
      text="Only receive assets on these networks"
      .networkImages=${s}
    ></wui-compatible-network>`}onReceiveClick(){c.f.push("WalletCompatibleNetworks")}onCopyClick(){try{this.address&&(s.f.copyToClopboard(this.address),l.f.showSuccess("Address copied"))}catch{l.f.showError("Failed to copy")}}};C.styles=x,$([(0,r.f)()],C.prototype,"address",void 0),$([(0,r.f)()],C.prototype,"profileName",void 0),$([(0,r.f)()],C.prototype,"network",void 0),C=$([(0,p.f)("w3m-wallet-receive-view")],C),e.s(["W3mWalletReceiveView",0,C],696988),e.i(696988),e.s(["W3mWalletReceiveView",0,C],684725)}]);

//# debugId=a65c341a-4528-b9ce-b4b0-d7d75b3f3b8b