// const margin = { top: 80, right: 120, bottom: 60, left: 80 };
// const width = 700 - margin.left - margin.right;
// const height = 400 - margin.top - margin.bottom;

// d3.csv("./data.csv").then(data => {

//     // Convert numeric fields
//     data.forEach(d => {
//         d.Drug_Experimentation = +d.Drug_Experimentation;
//         d.Smoking_Prevalence = +d.Smoking_Prevalence;
//     });

//     const ageGroups = Array.from(new Set(data.map(d => d.Age_Group))).sort();
//     const genders = ["Male", "Female"];

//     function buildHeatmap(containerID, valueField, titleText) {

//         // Prepare aggregated data
//         const heatmapData = [];
//         ageGroups.forEach(age => {
//             genders.forEach(gender => {
//                 const subset = data.filter(d => d.Age_Group === age && d.Gender === gender);
//                 const avg = d3.mean(subset, d => d[valueField]) || 0;
//                 heatmapData.push({ age, gender, avg });
//             });
//         });

//         const maxVal = d3.max(heatmapData, d => d.avg);
//         const minVal = d3.min(heatmapData, d => d.avg);

//         // SVG
//         const svg = d3.select(containerID)
//             .append("svg")
//             .attr("width", width + margin.left + margin.right + 60)
//             .attr("height", height + margin.top + margin.bottom)
//             .append("g")
//             .attr("transform", `translate(${margin.left},${margin.top})`);

//         // Scales
//         const xScale = d3.scaleBand().domain(genders).range([0, width]).padding(0.05);
//         const yScale = d3.scaleBand().domain(ageGroups).range([0, height]).padding(0.05);
//         const colorScale = d3.scaleSequential(d3.interpolateViridis).domain([minVal, maxVal]);

//         // Tooltip
//         const tooltip = d3.select("body").append("div")
//             .attr("class", "tooltip")
//             .style("position", "absolute")
//             .style("background", "white")
//             .style("padding", "6px 10px")
//             .style("border", "1px solid #aaa")
//             .style("border-radius", "4px")
//             .style("pointer-events", "none")
//             .style("opacity", 0);

//         // Draw cells
//         svg.selectAll("rect")
//             .data(heatmapData)
//             .enter()
//             .append("rect")
//             .attr("x", d => xScale(d.gender))
//             .attr("y", d => yScale(d.age))
//             .attr("width", xScale.bandwidth())
//             .attr("height", yScale.bandwidth())
//             .attr("fill", d => colorScale(d.avg))
//             .attr("stroke", "#fff")
//             .style("transform-origin", d => {
//                 const x = xScale(d.gender) + xScale.bandwidth()/2;
//                 const y = yScale(d.age) + yScale.bandwidth()/2;
//                 return `${x}px ${y}px`;
//             })
//             .on("mouseover", function(event, d) {
//                 d3.select(this)
//                     .transition().duration(150)
//                     .style("transform", "scale(1.1)");

//                 tooltip.transition().duration(150).style("opacity", 1);
//                 tooltip.html(`<strong>Age:</strong> ${d.age}<br><strong>Gender:</strong> ${d.gender}<br><strong>Avg:</strong> ${d.avg.toFixed(1)}`)
//                     .style("left", (event.pageX + 10) + "px")
//                     .style("top", (event.pageY - 28) + "px");
//             })
//             .on("mouseout", function() {
//                 d3.select(this)
//                     .transition().duration(150)
//                     .style("transform", "scale(1)");

//                 tooltip.transition().duration(150).style("opacity", 0);
//             });

//         // Text labels
//         svg.selectAll("text.values")
//             .data(heatmapData)
//             .enter()
//             .append("text")
//             .attr("class", "values")
//             .attr("x", d => xScale(d.gender) + xScale.bandwidth() / 2)
//             .attr("y", d => yScale(d.age) + yScale.bandwidth() / 2)
//             .attr("text-anchor", "middle")
//             .attr("dominant-baseline", "central")
//             .style("fill", "white")
//             .style("font-size", "12px")
//             .text(d => d.avg.toFixed(1));

//         // Axes
//         svg.append("g").call(d3.axisLeft(yScale));
//         svg.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(xScale));

//         // Y-axis label
//         svg.append("text")
//             .attr("transform", `translate(${-margin.left + 20}, ${height / 2}) rotate(-90)`)
//             .attr("text-anchor", "middle")
//             .style("font-size", "14px")
//             .style("font-weight", "bold")
//             .text("Age Group");

//         // X-axis label
//         svg.append("text")
//             .attr("x", width / 2)
//             .attr("y", height + 40)
//             .attr("text-anchor", "middle")
//             .style("font-size", "14px")
//             .style("font-weight", "bold")
//             .text("Gender");


//         // Title
//         svg.append("text")
//             .attr("x", width / 2)
//             .attr("y", -40)
//             .attr("text-anchor", "middle")
//             .style("font-size", "18px")
//             .style("font-weight", "bold")
//             .text(titleText);

//         // Legend with min/max values
//         const legendWidth = 20;
//         const legendHeight = height;

//         const defs = svg.append("defs");
//         const gradient = defs.append("linearGradient")
//             .attr("id", `${valueField}-gradient`)
//             .attr("x1", "0%").attr("x2", "0%")
//             .attr("y1", "100%").attr("y2", "0%");

//         gradient.append("stop").attr("offset", "0%").attr("stop-color", colorScale(minVal));
//         gradient.append("stop").attr("offset", "100%").attr("stop-color", colorScale(maxVal));

//         svg.append("rect")
//             .attr("x", width + 30)
//             .attr("y", 0)
//             .attr("width", legendWidth)
//             .attr("height", legendHeight)
//             .style("fill", `url(#${valueField}-gradient)`);

//         svg.append("text")
//             .attr("x", width + 60)
//             .attr("y", 5)
//             .style("font-size", "12px")
//             .text(maxVal.toFixed(1));

//         svg.append("text")
//             .attr("x", width + 60)
//             .attr("y", height - 5)
//             .style("font-size", "12px")
//             .attr("dominant-baseline", "hanging")
//             .text(minVal.toFixed(1));
//     }

//     // Build both heatmaps
//     buildHeatmap("#heatmap-drug", "Drug_Experimentation", "Avg Drug Experimentation by Age & Gender");
//     buildHeatmap("#heatmap-smoke", "Smoking_Prevalence", "Avg Smoking Prevalence by Age & Gender");

// });


const margin = { top: 80, right: 120, bottom: 60, left: 80 };
const width = 700 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

d3.csv("./data.csv").then(data => {

    // Convert numeric fields
    data.forEach(d => {
        d.Drug_Experimentation = +d.Drug_Experimentation;
        d.Smoking_Prevalence = +d.Smoking_Prevalence;
    });

    console.log("Raw data loaded:", data); // <-- log CSV data

    const ageGroups = Array.from(new Set(data.map(d => d.Age_Group))).sort();
    console.log("Age groups:", ageGroups); // <-- log age groups

    const genders = ["Male", "Female"];
    console.log("Genders:", genders); // <-- log genders array

    function buildHeatmap(containerID, valueField, titleText) {

        // Prepare aggregated data
        const heatmapData = [];
        ageGroups.forEach(age => {
            genders.forEach(gender => {
                const subset = data.filter(d => d.Age_Group === age && d.Gender === gender);
                const avg = d3.mean(subset, d => d[valueField]) || 0;
                heatmapData.push({ age, gender, avg });
            });
        });

        console.log(`Heatmap data for ${valueField}:`, heatmapData); // <-- log aggregated heatmap array

        const maxVal = d3.max(heatmapData, d => d.avg);
        const minVal = d3.min(heatmapData, d => d.avg);

        // SVG
        const svg = d3.select(containerID)
            .append("svg")
            .attr("width", width + margin.left + margin.right + 60)
            .attr("height", height + margin.top + margin.bottom)
            .append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        // Scales
        const xScale = d3.scaleBand().domain(genders).range([0, width]).padding(0.05);
        const yScale = d3.scaleBand().domain(ageGroups).range([0, height]).padding(0.05);
        const colorScale = d3.scaleSequential(d3.interpolateViridis).domain([minVal, maxVal]);

        // Tooltip
        const tooltip = d3.select("body").append("div")
            .attr("class", "tooltip")
            .style("position", "absolute")
            .style("background", "white")
            .style("padding", "6px 10px")
            .style("border", "1px solid #aaa")
            .style("border-radius", "4px")
            .style("pointer-events", "none")
            .style("opacity", 0);

        // Draw cells
        svg.selectAll("rect")
            .data(heatmapData)
            .enter()
            .append("rect")
            .attr("x", d => xScale(d.gender))
            .attr("y", d => yScale(d.age))
            .attr("width", xScale.bandwidth())
            .attr("height", yScale.bandwidth())
            .attr("fill", d => colorScale(d.avg))
            .attr("stroke", "#fff")
            .style("transform-origin", d => {
                const x = xScale(d.gender) + xScale.bandwidth()/2;
                const y = yScale(d.age) + yScale.bandwidth()/2;
                return `${x}px ${y}px`;
            })
            .on("mouseover", function(event, d) {
                console.log("Hovered bar data:", d); // <-- log hovered bar
                d3.select(this)
                    .transition().duration(150)
                    .style("transform", "scale(1.1)");

                tooltip.transition().duration(150).style("opacity", 1);
                tooltip.html(`<strong>Age:</strong> ${d.age}<br><strong>Gender:</strong> ${d.gender}<br><strong>Avg:</strong> ${d.avg.toFixed(1)}`)
                    .style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 28) + "px");
            })
            .on("mouseout", function() {
                d3.select(this)
                    .transition().duration(150)
                    .style("transform", "scale(1)");

                tooltip.transition().duration(150).style("opacity", 0);
            });

        // Text labels
        svg.selectAll("text.values")
            .data(heatmapData)
            .enter()
            .append("text")
            .attr("class", "values")
            .attr("x", d => xScale(d.gender) + xScale.bandwidth() / 2)
            .attr("y", d => yScale(d.age) + yScale.bandwidth() / 2)
            .attr("text-anchor", "middle")
            .attr("dominant-baseline", "central")
            .style("fill", "white")
            .style("font-size", "12px")
            .text(d => d.avg.toFixed(1));

        // Axes
        svg.append("g").call(d3.axisLeft(yScale));
        svg.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(xScale));

        // Y-axis label
        svg.append("text")
            .attr("transform", `translate(${-margin.left + 20}, ${height / 2}) rotate(-90)`)
            .attr("text-anchor", "middle")
            .style("font-size", "14px")
            .style("font-weight", "bold")
            .text("Age Group");

        // X-axis label
        svg.append("text")
            .attr("x", width / 2)
            .attr("y", height + 40)
            .attr("text-anchor", "middle")
            .style("font-size", "14px")
            .style("font-weight", "bold")
            .text("Gender");

        // Title
        svg.append("text")
            .attr("x", width / 2)
            .attr("y", -40)
            .attr("text-anchor", "middle")
            .style("font-size", "18px")
            .style("font-weight", "bold")
            .text(titleText);

        // Legend with min/max values
        const legendWidth = 20;
        const legendHeight = height;

        const defs = svg.append("defs");
        const gradient = defs.append("linearGradient")
            .attr("id", `${valueField}-gradient`)
            .attr("x1", "0%").attr("x2", "0%")
            .attr("y1", "100%").attr("y2", "0%");

        gradient.append("stop").attr("offset", "0%").attr("stop-color", colorScale(minVal));
        gradient.append("stop").attr("offset", "100%").attr("stop-color", colorScale(maxVal));

        svg.append("rect")
            .attr("x", width + 30)
            .attr("y", 0)
            .attr("width", legendWidth)
            .attr("height", legendHeight)
            .style("fill", `url(#${valueField}-gradient)`);

        svg.append("text")
            .attr("x", width + 60)
            .attr("y", 5)
            .style("font-size", "12px")
            .text(maxVal.toFixed(1));

        svg.append("text")
            .attr("x", width + 60)
            .attr("y", height - 5)
            .style("font-size", "12px")
            .attr("dominant-baseline", "hanging")
            .text(minVal.toFixed(1));
    }

    // Build both heatmaps
    buildHeatmap("#heatmap-drug", "Drug_Experimentation", "Avg Drug Experimentation by Age & Gender");
    buildHeatmap("#heatmap-smoke", "Smoking_Prevalence", "Avg Smoking Prevalence by Age & Gender");

});
