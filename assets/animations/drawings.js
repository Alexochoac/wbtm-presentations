// WBTM drawings: the one place they are kept. The homepage and the quick intro both load this file,
// so a change here shows on both. A page says  <div data-drawing="road"></div>  to show one.
// How they move is in drawings.css, next to this file.
(function () {
const DRAWINGS = {
// Many companies go in, WBTM picks and reaches out, meetings land in the calendar. Homepage top, deck "What we do"
'more-meetings': `<svg viewBox="0 0 420 210">
        <rect class="ca-box ha-t" style="animation-delay:0s" x="14" y="50" width="22" height="20" rx="3"/><rect class="ca-box ha-tp" style="animation-delay:.05s" x="42" y="50" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.1s" x="70" y="50" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.15s" x="98" y="50" width="22" height="20" rx="3"/>
        <rect class="ca-box ha-t" style="animation-delay:.1s" x="14" y="80" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.15s" x="42" y="80" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.2s" x="70" y="80" width="22" height="20" rx="3"/><rect class="ca-box ha-tp" style="animation-delay:.25s" x="98" y="80" width="22" height="20" rx="3"/>
        <rect class="ca-box ha-t" style="animation-delay:.2s" x="14" y="110" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.25s" x="42" y="110" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.3s" x="70" y="110" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.35s" x="98" y="110" width="22" height="20" rx="3"/>
        <rect class="ca-box ha-tp" style="animation-delay:.3s" x="14" y="140" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.35s" x="42" y="140" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.4s" x="70" y="140" width="22" height="20" rx="3"/><rect class="ca-box ha-t" style="animation-delay:.45s" x="98" y="140" width="22" height="20" rx="3"/>
        <path class="ca-line" d="M134 105 H178 M242 105 H284" stroke-dasharray="4 4"/>
        <circle class="ca-fill-amber ha-fly" style="--dx:157px;--dy:45px" cx="53" cy="60" r="5"/>
        <circle class="ca-fill-amber ha-fly" style="--dx:101px;--dy:15px;animation-delay:.2s" cx="109" cy="90" r="5"/>
        <circle class="ca-fill-amber ha-fly" style="--dx:185px;--dy:-45px;animation-delay:.4s" cx="25" cy="150" r="5"/>
        <rect x="186" y="81" width="48" height="48" rx="10" fill="#0A0A0A" stroke="#2C2C2C"/>
        <path class="ca-fill-amber ha-eyes" d="M191.6 101.3L204.2 105.3L199.6 108.7Z M228.4 101.3L215.8 105.3L220.4 108.7Z"/>
        <g class="ha-env" style="--dx:105px;--dy:-17px"><rect class="ca-fill-amber" x="233" y="100" width="16" height="11" rx="1.5"/><path d="M233 101 L241 107 L249 101" fill="none" stroke="#0A0A0A" stroke-width="1.3"/></g>
        <g class="ha-env" style="--dx:139px;--dy:9px;animation-delay:.5s"><rect class="ca-fill-amber" x="233" y="100" width="16" height="11" rx="1.5"/><path d="M233 101 L241 107 L249 101" fill="none" stroke="#0A0A0A" stroke-width="1.3"/></g>
        <g class="ha-env" style="--dx:71px;--dy:35px;animation-delay:1s"><rect class="ca-fill-amber" x="233" y="100" width="16" height="11" rx="1.5"/><path d="M233 101 L241 107 L249 101" fill="none" stroke="#0A0A0A" stroke-width="1.3"/></g>
        <rect class="ca-box" x="290" y="50" width="112" height="112" rx="8"/><rect class="ca-fill-line" x="290" y="50" width="112" height="20" rx="8"/>
        <rect class="ca-box" x="298" y="78" width="26" height="20" rx="3"/><rect class="ca-box ha-slot" style="animation-name:ha-slot1" x="332" y="78" width="26" height="20" rx="3"/><rect class="ca-box" x="366" y="78" width="26" height="20" rx="3"/>
        <rect class="ca-box" x="298" y="104" width="26" height="20" rx="3"/><rect class="ca-box" x="332" y="104" width="26" height="20" rx="3"/><rect class="ca-box ha-slot" style="animation-name:ha-slot2" x="366" y="104" width="26" height="20" rx="3"/>
        <rect class="ca-box ha-slot" style="animation-name:ha-slot3" x="298" y="130" width="26" height="20" rx="3"/><rect class="ca-box" x="332" y="130" width="26" height="20" rx="3"/><rect class="ca-box" x="366" y="130" width="26" height="20" rx="3"/>
        <text class="ha-lbl" x="67" y="190" text-anchor="middle">Many companies</text>
        <text class="ha-lbl" x="210" y="190" text-anchor="middle">We do the work</text>
        <text class="ha-lbl" x="346" y="190" text-anchor="middle">You get meetings</text>
      </svg>`,

// Slides from the library, one deck, languages, one link, views. Add-ons
'put-a-presentation': `<svg viewBox="0 0 280 150">
            <rect class="ca-box" x="12" y="30" width="26" height="18" rx="2"/><rect class="ca-box" x="44" y="30" width="26" height="18" rx="2"/><rect class="ca-box" x="76" y="30" width="26" height="18" rx="2"/>
            <rect class="ca-box" x="12" y="56" width="26" height="18" rx="2"/><rect class="ca-box" x="44" y="56" width="26" height="18" rx="2"/><rect class="ca-box" x="76" y="56" width="26" height="18" rx="2"/>
            <rect class="ca-box" x="12" y="82" width="26" height="18" rx="2"/><rect class="ca-box" x="44" y="82" width="26" height="18" rx="2"/><rect class="ca-box" x="76" y="82" width="26" height="18" rx="2"/>
            <rect class="ca-pick" style="--dx:127px;--dy:18px;animation-delay:0s" x="12" y="30" width="26" height="18" rx="2"/>
            <rect class="ca-pick" style="--dx:63px;--dy:18px;animation-delay:.25s" x="76" y="30" width="26" height="18" rx="2"/>
            <rect class="ca-pick" style="--dx:95px;--dy:-34px;animation-delay:.5s" x="44" y="82" width="26" height="18" rx="2"/>
            <g class="pap-deck">
              <rect class="ca-box" x="132" y="46" width="52" height="34" rx="3"/><rect class="ca-box" x="129" y="43" width="52" height="34" rx="3"/>
              <rect class="ca-box" x="126" y="40" width="52" height="34" rx="3"/>
              <rect class="ca-fill-amber" x="132" y="47" width="24" height="4" rx="1"/><rect class="ca-fill-line" x="132" y="55" width="38" height="3" rx="1"/><rect class="ca-fill-line" x="132" y="61" width="30" height="3" rx="1"/>
            </g>
            <g class="pap-lang"><rect class="ca-box ca-amber-s" x="137" y="16" width="30" height="16" rx="8"/>
              <text class="ca-txt pap-l1" x="152" y="27" text-anchor="middle">EN</text><text class="ca-txt pap-l2" x="152" y="27" text-anchor="middle">ES</text><text class="ca-txt pap-l3" x="152" y="27" text-anchor="middle">DE</text></g>
            <g class="pap-link"><path class="ca-line" d="M182 57 H200"/><rect class="ca-box ca-amber-s" x="200" y="48" width="70" height="18" rx="9"/>
              <path class="ca-line" d="M212 57 h4 M222 57 h4" stroke-linecap="round"/><rect class="ca-line" x="209" y="54" width="9" height="6" rx="3"/><rect class="ca-line" x="220" y="54" width="9" height="6" rx="3"/>
              <text class="ca-txt" x="250" y="60" text-anchor="middle">link</text></g>
            <g class="pap-eye"><path class="ca-line" d="M200 100 Q211 89 222 100 Q211 111 200 100Z"/><circle class="ca-fill-amber" cx="211" cy="100" r="3"/></g>
            <circle class="ca-fill-amber pap-v1" cx="236" cy="100" r="4"/><circle class="ca-fill-amber pap-v2" cx="248" cy="100" r="4"/><circle class="ca-fill-amber pap-v3" cx="260" cy="100" r="4"/>
          </svg>`,

// Your AI, the WBTM layer on top, a role each. Add-ons
'one-assistant-per-role': `<svg viewBox="0 0 280 150">
            <rect class="ca-box" x="14" y="112" width="252" height="30" rx="6"/>
            <defs><linearGradient id="gem" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#4285F4"/><stop offset=".55" stop-color="#9B72CB"/><stop offset="1" stop-color="#D96570"/></linearGradient></defs>
            <rect class="ca-box oa-c1" x="24" y="115" width="52" height="24" rx="12"/><svg x="41" y="118" width="18" height="18" viewBox="0 0 24 24"><path fill="#D97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>
            <rect class="ca-box oa-c2" x="84" y="115" width="52" height="24" rx="12"/><svg x="101" y="118" width="18" height="18" viewBox="0 0 24 24"><path fill="var(--d-strong)" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>
            <rect class="ca-box oa-c3" x="144" y="115" width="52" height="24" rx="12"/><svg x="161" y="118" width="18" height="18" viewBox="0 0 24 24"><path fill="url(#gem)" d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"/></svg>
            <rect class="ca-box" x="204" y="115" width="52" height="24" rx="12"/><path class="ca-line" d="M230 121.5 v11 M224.5 127 h11" style="stroke:var(--ink);stroke-width:2"/>
            <g class="oa-mid">
              <rect class="ca-box ca-amber-s" x="40" y="74" width="200" height="28" rx="6"/>
              <rect x="48" y="79" width="18" height="18" rx="4" fill="#0A0A0A"/><path class="ca-fill-amber" d="M50.1 86.6L54.8 88.1L53.1 89.4Z M63.9 86.6L59.2 88.1L60.9 89.4Z"/>
              <rect class="ca-line" x="88" y="80" width="12" height="16" rx="1"/><path class="ca-line" d="M91 85h6M91 89h6M91 93h4"/>
              <path class="ca-line" d="M140 80 l-5 9 h6 l-4 7" stroke-linejoin="round"/>
              <path class="ca-line" d="M178 82 v4 M184 82 v4 M175 86 h12 v3 a6 6 0 0 1 -12 0 z M181 95 v3"/>
              <text class="ca-txt ca-small" x="106" y="92">rules</text><text class="ca-txt ca-small" x="148" y="92">skills</text><text class="ca-txt ca-small" x="194" y="92">tools</text>
            </g>
            <path class="ca-line oa-wire" d="M80 74 V50 M140 74 V50 M200 74 V50"/>
            <g class="oa-r1"><circle class="ca-box oa-ring" cx="80" cy="36" r="13"/><path class="ca-fill-amber" d="M73 34L78.5 36.2L76.3 37.8Z M87 34L81.5 36.2L83.7 37.8Z"/><text class="ca-txt" x="80" y="15" text-anchor="middle">Sales</text></g>
            <g class="oa-r2"><circle class="ca-box oa-ring" cx="140" cy="36" r="13"/><path class="ca-fill-amber" d="M133 34L138.5 36.2L136.3 37.8Z M147 34L141.5 36.2L143.7 37.8Z"/><text class="ca-txt" x="140" y="15" text-anchor="middle">Service</text></g>
            <g class="oa-r3"><circle class="ca-box oa-ring" cx="200" cy="36" r="13"/><path class="ca-fill-amber" d="M193 34L198.5 36.2L196.3 37.8Z M207 34L201.5 36.2L203.7 37.8Z"/><text class="ca-txt" x="200" y="15" text-anchor="middle">Finance</text></g>
          </svg>`,

// Work travels through the agent. Add-ons
'automations': `<svg viewBox="0 0 280 150">
            <path class="ca-line" d="M46 36 L140 75 L234 36 M46 114 L140 75 L234 114"/>
            <rect class="ca-box" x="20" y="24" width="52" height="24" rx="5"/><text class="ca-txt" x="46" y="39" text-anchor="middle">CRM</text>
            <rect class="ca-box" x="208" y="24" width="52" height="24" rx="5"/><text class="ca-txt" x="234" y="39" text-anchor="middle">Email</text>
            <rect class="ca-box" x="20" y="102" width="52" height="24" rx="5"/><text class="ca-txt" x="46" y="117" text-anchor="middle">Sheets</text>
            <rect class="ca-box" x="208" y="102" width="52" height="24" rx="5"/><text class="ca-txt" x="234" y="117" text-anchor="middle">Calendar</text>
            <g class="au-agent"><rect x="120" y="55" width="40" height="40" rx="8" fill="#0A0A0A" stroke="#2C2C2C"/>
              <path class="ca-fill-amber au-eyes" d="M124.6 71.9L135.2 75.2L131.4 78.1Z M155.4 71.9L144.8 75.2L148.6 78.1Z"/></g>
            <circle class="ca-fill-amber au-dot au-d1" style="--dx:94px;--dy:39px" cx="46" cy="36" r="4"/>
            <circle class="ca-fill-amber au-dot au-d2" style="--dx:94px;--dy:-39px" cx="140" cy="75" r="4"/>
            <circle class="ca-fill-amber au-dot au-d3" style="--dx:94px;--dy:-39px" cx="46" cy="114" r="4"/>
            <circle class="ca-fill-amber au-dot au-d4" style="--dx:94px;--dy:39px" cx="140" cy="75" r="4"/>
            <path class="au-tick au-t1" d="M252 14 l4 4 l8 -8" fill="none" stroke="#F5A623" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="au-tick au-t2" d="M252 92 l4 4 l8 -8" fill="none" stroke="#F5A623" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`,

// Talk, Build, then round and round at Run; the second drawing is for phones. How we work
'road': `<svg class="wide" viewBox="0 0 1120 262" aria-hidden="true">
        <path class="r-way" d="M30 250 C90 250 110 210 190 210 C290 210 300 150 375 150 S460 210 560 210 C700 210 760 240 930 240"/><circle class="r-way" cx="930" cy="150" r="90"/>
        <path class="r-go" pathLength="1" style="animation-delay:.4s" d="M30 250 C90 250 110 210 190 210"/>
        <path class="r-go" pathLength="1" style="animation-delay:2.4s" d="M190 210 C290 210 300 150 375 150 S460 210 560 210"/>
        <path class="r-go" pathLength="1" style="animation-delay:4.6s" d="M560 210 C700 210 760 240 930 240"/>
        <path class="r-go" pathLength="1" style="animation-delay:5.8s;animation-duration:2.2s" d="M930 240 A90 90 0 1 0 930 60 A90 90 0 1 0 930 240"/>
        <circle class="r-node" cx="190" cy="210" r="11"/><circle class="r-node" cx="560" cy="210" r="11"/>
        <circle class="r-node" cx="1020" cy="150" r="7"/><circle class="r-node" cx="930" cy="60" r="7"/><circle class="r-node" cx="840" cy="150" r="7"/>
        <text class="r-txt" x="1036" y="155">Run</text><text class="r-txt" x="930" y="42" text-anchor="middle">Read</text><text class="r-txt" x="824" y="155" text-anchor="end">Sharpen</text>
        <g class="r-in" style="animation-delay:1.5s"><rect class="ca-box" x="108" y="82" width="116" height="38" rx="12"/><path class="r-way" style="stroke-width:3" d="M126 101 h78"/></g>
        <g class="r-in" style="animation-delay:1.9s"><rect x="156" y="132" width="116" height="38" rx="12" fill="#F5A623"/><path d="M174 151 h78" stroke="#0A0A0A" stroke-width="3" stroke-linecap="round"/></g>
        <g class="r-in" style="animation-delay:3.5s"><path class="ca-line" d="M476 80 V98 L545 124 M560 80 V124 M644 80 V98 L575 124" stroke-width="2"/>
          <rect class="ca-box" x="440" y="50" width="72" height="30" rx="5"/><rect class="ca-box" x="524" y="50" width="72" height="30" rx="5"/><rect class="ca-box" x="608" y="50" width="72" height="30" rx="5"/>
          <text class="r-txt" x="476" y="70" text-anchor="middle">CRM</text><text class="r-txt" x="560" y="70" text-anchor="middle">Email</text><text class="r-txt" x="644" y="70" text-anchor="middle">Calendar</text></g>
        <g class="r-in" style="animation-delay:3.9s"><rect x="532" y="122" width="56" height="56" rx="10" fill="#0A0A0A" stroke="#F5A623" stroke-width="2"/><svg x="532" y="122" width="56" height="56" viewBox="0 0 100 100"><path fill="#F5A623" d="M11.6 42.2L38 50.6L28.4 57.8Z M88.4 42.2L62 50.6L71.6 57.8Z"/></svg></g>
        <rect class="ca-fill-line r-bar" style="animation-delay:5.9s" x="889" y="160" width="15" height="18" rx="2"/><rect class="ca-fill-line r-bar" style="animation-delay:8s" x="911" y="146" width="15" height="32" rx="2"/>
        <rect class="ca-fill-line r-bar" style="animation-delay:10.2s" x="933" y="130" width="15" height="48" rx="2"/><rect class="ca-fill-amber r-bar" style="animation-delay:12.4s" x="955" y="110" width="15" height="68" rx="2"/>
        <text class="r-txt" x="930" y="200" text-anchor="middle">meetings</text>
        <circle class="r-dot" r="12" fill="#F5A623" stroke="#0A0A0A" stroke-width="3">
          <animateMotion begin="0s" dur="1.6s" calcMode="linear" keyPoints="0;0;1" keyTimes="0;.25;1" fill="freeze" path="M30 250 C90 250 110 210 190 210"/>
          <animateMotion begin="2.4s" dur="1.2s" fill="freeze" path="M190 210 C290 210 300 150 375 150 S460 210 560 210"/>
          <animateMotion begin="4.6s" dur="1.2s" fill="freeze" path="M560 210 C700 210 760 240 930 240"/>
          <animateMotion begin="5.8s" dur="2.2s" repeatCount="indefinite" path="M930 240 A90 90 0 1 0 930 60 A90 90 0 1 0 930 240"/>
        </circle>
      </svg>
      <svg class="tall" viewBox="0 0 120 430" aria-hidden="true">
        <path class="r-way" d="M60 4 V65 C60 130 20 130 60 195 C85 245 108 260 108 345"/><circle class="r-way" cx="60" cy="345" r="48"/>
        <path class="r-go" pathLength="1" style="animation-delay:.4s" d="M60 4 V65"/>
        <path class="r-go" pathLength="1" style="animation-delay:2.4s" d="M60 65 C60 130 20 130 60 195"/>
        <path class="r-go" pathLength="1" style="animation-delay:4.6s" d="M60 195 C85 245 108 260 108 345"/>
        <path class="r-go" pathLength="1" style="animation-delay:5.8s;animation-duration:2.2s" d="M108 345 A48 48 0 1 1 12 345 A48 48 0 1 1 108 345"/>
        <rect class="ca-fill-line r-bar" style="animation-delay:5.9s" x="34" y="356" width="10" height="12" rx="2"/><rect class="ca-fill-line r-bar" style="animation-delay:8s" x="48" y="346" width="10" height="22" rx="2"/>
        <rect class="ca-fill-line r-bar" style="animation-delay:10.2s" x="62" y="335" width="10" height="33" rx="2"/><rect class="ca-fill-amber r-bar" style="animation-delay:12.4s" x="76" y="322" width="10" height="46" rx="2"/>
        <circle class="r-dot" r="9" fill="#F5A623" stroke="#0A0A0A" stroke-width="2.5">
          <animateMotion begin="0s" dur="1.6s" calcMode="linear" keyPoints="0;0;1" keyTimes="0;.25;1" fill="freeze" path="M60 4 V65"/>
          <animateMotion begin="2.4s" dur="1.2s" fill="freeze" path="M60 65 C60 130 20 130 60 195"/>
          <animateMotion begin="4.6s" dur="1.2s" fill="freeze" path="M60 195 C85 245 108 260 108 345"/>
          <animateMotion begin="5.8s" dur="2.2s" repeatCount="indefinite" path="M108 345 A48 48 0 1 1 12 345 A48 48 0 1 1 108 345"/>
        </circle>
        <rect class="ca-box" x="32" y="37" width="56" height="56" rx="10"/><g class="r-in" style="animation-delay:1.5s"><rect class="ca-fill-line" x="40" y="48" width="30" height="13" rx="5"/></g><g class="r-in" style="animation-delay:1.9s"><rect class="ca-fill-amber" x="50" y="68" width="30" height="13" rx="5"/></g>
        <rect x="32" y="167" width="56" height="56" rx="10" fill="#0A0A0A" stroke="#4A4A4A"/><svg class="r-in" style="animation-delay:3.5s" x="32" y="167" width="56" height="56" viewBox="0 0 100 100"><path fill="#F5A623" d="M11.6 42.2L38 50.6L28.4 57.8Z M88.4 42.2L62 50.6L71.6 57.8Z"/></svg>
      </svg>`,

// Find, train, replace, and start over. Why WBTM
'lane-hire': `<i class="n"></i><i class="n"></i><i class="n"></i><i class="loop"></i><span class="again">and start over</span><i class="dot-go"></i>`,

// Straight to meetings in the calendar. Why WBTM
'lane-wbtm': `<i class="n"></i><i class="n"></i><i class="n"></i><i class="way"></i><i class="fill"></i>
          <svg class="cal" viewBox="0 0 54 54"><rect x="2" y="6" width="50" height="46" rx="6" fill="#1E1E1E" stroke="#F5A623" stroke-width="2.5"/><path d="M2 18 H52 M15 2 V10 M39 2 V10" stroke="#F5A623" stroke-width="2.5"/>
            <g fill="#4A4A4A"><rect x="9" y="24" width="9" height="9" rx="2"/><rect x="22.5" y="24" width="9" height="9" rx="2"/><rect x="36" y="24" width="9" height="9" rx="2"/><rect x="9" y="38" width="9" height="9" rx="2"/><rect x="22.5" y="38" width="9" height="9" rx="2"/><rect x="36" y="38" width="9" height="9" rx="2"/></g>
            <g fill="#F5A623"><rect class="m m1" x="22.5" y="24" width="9" height="9" rx="2"/><rect class="m m2" x="9" y="38" width="9" height="9" rx="2"/><rect class="m m3" x="36" y="38" width="9" height="9" rx="2"/></g></svg>
          <svg class="tile" viewBox="0 0 100 100"><rect x="2" y="2" width="96" height="96" rx="18" fill="#0A0A0A" stroke="#F5A623" stroke-width="4"/><path fill="#F5A623" d="M11.6 42.2L38 50.6L28.4 57.8Z M88.4 42.2L62 50.6L71.6 57.8Z"/></svg>`,

};
document.querySelectorAll('[data-drawing]').forEach(el => { el.innerHTML = DRAWINGS[el.dataset.drawing] || ''; });

// The road starts when it comes into view, and starts again the next time
const seen = new IntersectionObserver(es => es.forEach(e => {
  const road = e.target, on = road.classList.contains('play');
  if (!e.isIntersecting) road.classList.remove('play');
  else if (!on && e.intersectionRatio >= .3) {
    road.classList.add('play');
    road.querySelectorAll('svg').forEach(s => { if (s.setCurrentTime) s.setCurrentTime(0); });
  }
}), { threshold: [0, .3] });
document.querySelectorAll('.road').forEach(r => seen.observe(r));
})();
