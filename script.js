
// =====================================================
// SILENT ASPIRATION — INTERACTIVE WEBSITE SCRIPT
// =====================================================


// =====================================================

// =====================================================
// 2. INTERACTIVE DEVICE COMPONENT INFORMATION
// =====================================================

const componentInfo = {

    piezo: {
        title: "Piezoelectric sensor",

        description:
            "A piezoelectric element can generate an electrical signal when mechanically deformed. In this concept, it is explored as a channel for detecting movement-related changes near the laryngeal region. Its output would need calibration and comparison with a reference signal."
    },

    mic: {
        title: "Contact microphone",

        description:
            "A contact microphone captures vibrations transmitted through the skin. Its signal may contain swallowing-related acoustic events, although speech, movement and environmental noise can also affect it."
    },

    emg: {
        title: "Surface EMG electrodes",

        description:
            "Surface electromyography measures electrical activity associated with nearby muscles. Electrode placement, skin contact, analogue conditioning and signal cross-talk must be considered during testing."
    }

};


const componentButtons =
    document.querySelectorAll("[data-component]");

const componentTitle =
    document.getElementById("componentTitle");

const componentDescription =
    document.getElementById("componentDescription");


componentButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedInfo =
            componentInfo[button.dataset.component];

        if (
            !selectedInfo ||
            !componentTitle ||
            !componentDescription
        ) {
            return;
        }

        // Remove active state from other components
        componentButtons.forEach((item) => {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        // Highlight selected component
        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );

        // Update information panel
        componentTitle.textContent =
            selectedInfo.title;

        componentDescription.textContent =
            selectedInfo.description;

    });

});


// =====================================================
// 3. INITIAL SENSOR SELECTION
// =====================================================

if (
    componentButtons.length > 0 &&
    componentTitle &&
    componentDescription
) {

    const firstButton = componentButtons[0];

    const firstInfo =
        componentInfo[firstButton.dataset.component];

    if (firstInfo) {

        firstButton.classList.add("active");

        firstButton.setAttribute(
            "aria-pressed",
            "true"
        );

        componentTitle.textContent =
            firstInfo.title;

        componentDescription.textContent =
            firstInfo.description;

    }

}


// =====================================================
// 4. RESTORED ANNUAL MORTALITY BAR GRAPH
// =====================================================

// US deaths with aspiration pneumonia as the
// underlying cause — NOT silent aspiration deaths.

const mortalityData = [

    { year: 2008, deaths: 16608 },
    { year: 2009, deaths: 15948 },
    { year: 2010, deaths: 17011 },
    { year: 2011, deaths: 18195 },
    { year: 2012, deaths: 17897 },
    { year: 2013, deaths: 18579 },
    { year: 2014, deaths: 18792 },
    { year: 2015, deaths: 19803 },
    { year: 2016, deaths: 19715 },
    { year: 2017, deaths: 20108 }

];


// =====================================================
// 5. DRAW THE GRAPH
// =====================================================

function drawMortalityChart() {

    const svg =
        document.getElementById("mortalityChart");

    if (!svg) return;

    const NS = "http://www.w3.org/2000/svg";

    const width = 900;
    const height = 330;

    const left = 66;
    const right = 18;

    const top = 28;
    const bottom = 48;

    const plotHeight =
        height - top - bottom;

    const plotWidth =
        width - left - right;

    const minValue = 14000;
    const maxValue = 22000;

    const ticks = [
        14000,
        16000,
        18000,
        20000,
        22000
    ];

    const slot =
        plotWidth / mortalityData.length;

    const barWidth =
        Math.min(46, slot * 0.58);


    // Clear previous graph
    svg.replaceChildren();


    // SVG element creation helper
    function addSvg(tag, attrs, textContent) {

        const element =
            document.createElementNS(NS, tag);

        Object.entries(attrs).forEach(
            ([key, value]) => {
                element.setAttribute(key, value);
            }
        );

        if (textContent !== undefined) {
            element.textContent = textContent;
        }

        svg.appendChild(element);

        return element;
    }


    // Draw horizontal gridlines and Y-axis labels
    ticks.forEach((tick) => {

        const y =
            top +
            ((maxValue - tick) / (maxValue - minValue))
            * plotHeight;

        addSvg(
            "line",
            {
                x1: left,
                y1: y,
                x2: width - right,
                y2: y,
                class: "chart-gridline"
            }
        );

        addSvg(
            "text",
            {
                x: left - 12,
                y: y + 4,
                "text-anchor": "end",
                class: "chart-axis-label"
            },
            (tick / 1000) + "k"
        );

    });


    // Draw annual bars
    mortalityData.forEach((item, index) => {

        const x =
            left +
            index * slot +
            (slot - barWidth) / 2;

        const barHeight =
            ((item.deaths - minValue) /
                (maxValue - minValue)) *
            plotHeight;

        const y =
            top + plotHeight - barHeight;


        // Bar
        const rect = addSvg(
            "rect",
            {
                x: x,
                y: y,
                width: barWidth,
                height: Math.max(2, barHeight),
                rx: 5,
                ry: 5,
                class: "chart-bar",
                tabindex: "0",
                role: "img",
                "aria-label":
                    `${item.year}: ${item.deaths.toLocaleString("en-US")} deaths`
            }
        );


        // Tooltip
        const title =
            document.createElementNS(NS, "title");

        title.textContent =
            `${item.year}: ${item.deaths.toLocaleString("en-US")} deaths`;

        rect.appendChild(title);


        // Year label
        addSvg(
            "text",
            {
                x: x + barWidth / 2,
                y: height - 17,
                "text-anchor": "middle",
                class: "chart-year-label"
            },
            String(item.year)
        );

    });

}


// =====================================================
// 6. INITIALISE GRAPH
// =====================================================

drawMortalityChart();


// =====================================================
// END OF SCRIPT
// =====================================================
