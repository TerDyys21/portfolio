// Fixed colors, not theme ones: the mark always sits on its own white disc.
const navy = "#0a1230";
const blue = "#1f5fd0";
const wave = "#4a80dc";

/** SEÑAS logo: a sound wave entering an ear. */
export function SenasLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="-120 -115 1540 1540" className={className} aria-hidden="true">
      <circle cx="650" cy="655" r="770" fill="#fff" />
      <g fill={navy}>
        <path d="M506 438C512 250 650 106 850 106C1050 106 1182 290 1182 500C1182 700 1080 790 1000 880C930 960 915 1030 880 1085C840 1155 780 1204 700 1204C600 1204 530 1110 530 1010C530 975 540 955 556 930C556 1060 610 1150 700 1150C775 1150 815 1105 845 1035C885 940 915 880 985 795C1060 705 1114 610 1114 480C1114 310 990 182 840 182C680 182 560 290 506 438Z" />
        <path d="M727 308C760 294 790 288 825 288C955 288 1040 400 1040 535C1040 650 975 755 895 832C950 740 988 650 988 545C988 420 905 338 800 338C773 338 748 348 727 362Z" />
        <path d="M680 480C800 480 883 580 883 700C883 810 810 870 775 930C752 970 730 990 697 990C672 990 652 972 652 948C652 915 700 848 770 848C820 848 843 770 843 700C843 600 780 525 680 525Z" />
        <path d="M615 520C622 555 636 580 656 592C658 570 655 550 650 525Z" />
      </g>
      <g fill={blue}>
        <path d="M727 308C650 338 597 395 597 465C597 515 612 551 642 551C675 551 704 525 704 502C704 482 667 478 667 437C667 405 695 380 727 362Z" />
        <ellipse cx="703" cy="942" rx="38" ry="25" transform="rotate(-12 703 942)" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M626 740H790" stroke={navy} strokeWidth="9" />
        <path
          d="M100 734v12M123 734v12M147 717v46M172 709v62M196 721v38M221 695v90M241 685v110M266 674v132M290 622v236M314 652v176M337 683v114M363 642v196M384 611v258M410 647v186M432 636v208M457 559v362M483 632v216M506 651v178M526 687v106M552 673v134M576 698v84M600 719v42M626 720v40"
          stroke={wave}
          strokeWidth="14"
        />
      </g>
    </svg>
  );
}
