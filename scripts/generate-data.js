/**
 * Generate static location data with coordinates
 * This script fetches coordinates from Nominatim API for locations
 * that don't have pre-defined coordinates and saves all data to public/data/locations.json
 */

const fs = require('fs');
const path = require('path');

// Raw location data
const rawData = [
    { district: "เขตเลือกตั้งที่ 1", place: "ลานจอดรถสำนักงานเขตพระนคร", queryName: "สำนักงานเขตพระนคร", area: "พระนคร" },
    { district: "เขตเลือกตั้งที่ 1", place: "สำนักงานเขตป้อมปราบศัตรูพ่าย", queryName: "สำนักงานเขตป้อมปราบศัตรูพ่าย", area: "ป้อมปราบศัตรูพ่าย" },
    { district: "เขตเลือกตั้งที่ 1", place: "สำนักงานเขตสัมพันธวงศ์", queryName: "สำนักงานเขตสัมพันธวงศ์", area: "สัมพันธวงศ์" },
    { district: "เขตเลือกตั้งที่ 1", place: "วชิราวุธวิทยาลัย", queryName: "วชิราวุธวิทยาลัย", area: "ดุสิต" },
    { district: "เขตเลือกตั้งที่ 1", place: "สโมสรสมาคมใหหนำแห่งประเทศไทย", queryName: "สมาคมใหหนำแห่งประเทศไทย", area: "บางรัก" },

    { district: "เขตเลือกตั้งที่ 2", place: "สมาคมแต้จิ๋วแห่งประเทศไทย", queryName: "สมาคมแต้จิ๋วแห่งประเทศไทย", area: "สาทร" },
    { district: "เขตเลือกตั้งที่ 2", place: "อาคารนิมิตบุตร", queryName: "อาคารนิมิตบุตร", area: "ปทุมวัน" },
    { district: "เขตเลือกตั้งที่ 2", place: "สำนักงานเขตราชเทวี", queryName: "สำนักงานเขตราชเทวี", area: "ราชเทวี" },

    { district: "เขตเลือกตั้งที่ 3", place: "โลตัสพระราม 3", queryName: "โลตัส พระราม 3", area: "ยานนาวา" },
    { district: "เขตเลือกตั้งที่ 3", place: "สำนักงานเขตบางคอแหลม", queryName: "สำนักงานเขตบางคอแหลม", area: "บางคอแหลม" },

    { district: "เขตเลือกตั้งที่ 4", place: "โรงแรมแอมบาสซาเดอร์ กรุงเทพฯ", queryName: "โรงแรมแอมบาสซาเดอร์ สุขุมวิท 11", area: "วัฒนา" },
    { district: "เขตเลือกตั้งที่ 4", place: "สำนักงานเขตคลองเตย", queryName: "สำนักงานเขตคลองเตย", area: "คลองเตย" },

    { district: "เขตเลือกตั้งที่ 5", place: "สำนักงานเขตห้วยขวาง", queryName: "สำนักงานเขตห้วยขวาง", area: "ห้วยขวาง" },

    { district: "เขตเลือกตั้งที่ 6", place: "สำนักงานเขตพญาไท", queryName: "สำนักงานเขตพญาไท", area: "พญาไท" },
    { district: "เขตเลือกตั้งที่ 6", place: "ศูนย์เยาวชนกรุงเทพมหานคร (ไทย-ญี่ปุ่น)", queryName: "ศูนย์เยาวชนกรุงเทพมหานคร (ไทย-ญี่ปุ่น)", area: "ดินแดง" },

    { district: "เขตเลือกตั้งที่ 7", place: "สำนักงานเขตบางซื่อ", queryName: "สำนักงานเขตบางซื่อ", area: "บางซื่อ" },
    { district: "เขตเลือกตั้งที่ 8", place: "สำนักงานเขตหลักสี่", queryName: "สำนักงานเขตหลักสี่", area: "หลักสี่" },
    { district: "เขตเลือกตั้งที่ 9", place: "มหาวิทยาลัยราชภัฏจันทรเกษม", queryName: "มหาวิทยาลัยราชภัฏจันทรเกษม", area: "จตุจักร" },
    { district: "เขตเลือกตั้งที่ 10", place: "สำนักงานเขตดอนเมือง", queryName: "สำนักงานเขตดอนเมือง", area: "ดอนเมือง" },
    { district: "เขตเลือกตั้งที่ 11", place: "วัดหนองใหญ่", queryName: "วัดหนองใหญ่ สายไหม", area: "สายไหม" },
    { district: "เขตเลือกตั้งที่ 12", place: "วัดศิริพงษ์ธรรมนิมิต", queryName: "วัดศิริพงษ์ธรรมนิมิต", area: "บางเขน" },
    { district: "เขตเลือกตั้งที่ 13", place: "โรงเรียนสตรีวิทยา 2", queryName: "โรงเรียนสตรีวิทยา 2", area: "ลาดพร้าว" },

    { district: "เขตเลือกตั้งที่ 14", place: "อิมพีเรียลเวิล์ด ลาดพร้าว", queryName: "บิ๊กซี ลาดพร้าว", area: "วังทองหลาง" },
    { district: "เขตเลือกตั้งที่ 14", place: "ตะวันนา 2", queryName: "ตะวันนา บางกะปิ", area: "บางกะปิ" },

    { district: "เขตเลือกตั้งที่ 15", place: "สำนักงานเขตคันนายาว", queryName: "สำนักงานเขตคันนายาว", area: "คันนายาว" },
    { district: "เขตเลือกตั้งที่ 15", place: "สำนักงานเขตบึงกุ่ม", queryName: "สำนักงานเขตบึงกุ่ม", area: "บึงกุ่ม" },

    { district: "เขตเลือกตั้งที่ 16", place: "สำนักงานเขตคลองสามวา", queryName: "สำนักงานเขตคลองสามวา", area: "คลองสามวา" },
    { district: "เขตเลือกตั้งที่ 17", place: "โรงเรียนวัดหนองจอก (ภักดีนรเศรษฐ)", queryName: "โรงเรียนวัดหนองจอก", area: "หนองจอก" },
    { district: "เขตเลือกตั้งที่ 18", place: "วัดใหม่ลำนกแขวก", queryName: "วัดใหม่ลำนกแขวก", area: "มีนบุรี" },
    { district: "เขตเลือกตั้งที่ 19", place: "สำนักงานเขตสะพานสูง", queryName: "สำนักงานเขตสะพานสูง", area: "สะพานสูง" },
    { district: "เขตเลือกตั้งที่ 20", place: "สำนักงานเขตลาดกระบัง", queryName: "สำนักงานเขตลาดกระบัง", area: "ลาดกระบัง" },
    { district: "เขตเลือกตั้งที่ 21", place: "มหาวิทยาลัยรามคำแหง 2", queryName: "มหาวิทยาลัยรามคำแหง 2", area: "ประเวศ" },
    { district: "เขตเลือกตั้งที่ 22", place: "สำนักงานเขตสวนหลวง", queryName: "สำนักงานเขตสวนหลวง", area: "สวนหลวง" },
    { district: "เขตเลือกตั้งที่ 23", place: "โรงเรียนพระโขนงพิทยาลัย", queryName: "โรงเรียนพระโขนงพิทยาลัย", area: "บางนา" },

    { district: "เขตเลือกตั้งที่ 24", place: "สวนป่าเฉลิมพระเกียรติใต้สะพานตากสิน", queryName: "สวนป่าเฉลิมพระเกียรติใต้สะพานสมเด็จพระเจ้าตากสินมหาราช", area: "คลองสาน" },

    { district: "เขตเลือกตั้งที่ 25", place: "สำนักงานเขตราษฎร์บูรณะ", queryName: "สำนักงานเขตราษฎร์บูรณะ", area: "ราษฎร์บูรณะ" },
    { district: "เขตเลือกตั้งที่ 25", place: "ศูนย์กีฬาเฉลิมพระเกียรติ (บางมด)", queryName: "ศูนย์กีฬาเฉลิมพระเกียรติ (บางมด)", area: "ทุ่งครุ" },

    { district: "เขตเลือกตั้งที่ 26", place: "สำนักงานเขตจอมทอง", queryName: "สำนักงานเขตจอมทอง", area: "จอมทอง" },
    { district: "เขตเลือกตั้งที่ 27", place: "เซ็นทรัลพลาซา พระราม 2", queryName: "เซ็นทรัล พระราม 2", area: "บางขุนเทียน" },
    { district: "เขตเลือกตั้งที่ 28", place: "วิทยาลัยเทคนิคราชสิทธาราม", queryName: "วิทยาลัยเทคนิคราชสิทธาราม", area: "บางบอน" },
    { district: "เขตเลือกตั้งที่ 29", place: "สำนักงานเขตหนองแขม", queryName: "สำนักงานเขตหนองแขม", area: "หนองแขม" },

    { district: "เขตเลือกตั้งที่ 30", place: "สำนักงานเขตภาษีเจริญ", queryName: "สำนักงานเขตภาษีเจริญ", area: "ภาษีเจริญ" },
    { district: "เขตเลือกตั้งที่ 30", place: "สำนักงานเขตบางแค", queryName: "สำนักงานเขตบางแค", area: "บางแค" },

    { district: "เขตเลือกตั้งที่ 31", place: "สำนักงานเขตทวีวัฒนา", queryName: "สำนักงานเขตทวีวัฒนา", area: "ทวีวัฒนา" },
    { district: "เขตเลือกตั้งที่ 31", place: "สำนักงานเขตตลิ่งชัน", queryName: "สำนักงานเขตตลิ่งชัน", area: "ตลิ่งชัน" },

    { district: "เขตเลือกตั้งที่ 32", place: "วิทยาลัยเทคโนโลยีสยาม", queryName: "วิทยาลัยเทคโนโลยีสยาม", area: "บางกอกใหญ่" },
    { district: "เขตเลือกตั้งที่ 32", place: "วัดเวฬุราชิณ", queryName: "วัดเวฬุราชิณ", area: "ธนบุรี" },

    { district: "เขตเลือกตั้งที่ 33", place: "สำนักงานเขตบางกอกน้อย", queryName: "สำนักงานเขตบางกอกน้อย", area: "บางกอกน้อย" },
    { district: "เขตเลือกตั้งที่ 33", place: "ใต้สะพานพระราม 8 (ฝั่งธนบุรี)", queryName: "สวนหลวงพระราม 8", area: "บางพลัด" }
];

// Pre-defined fallback coordinates for locations that may not geocode correctly
const fallbackCoordinates = {
    "สำนักงานเขตพระนคร": [13.7643, 100.5027],
    "อาคารนิมิตบุตร": [13.7461, 100.5298],
    "สำนักงานเขตจอมทอง": [13.6775, 100.4497],
    "วชิราวุธวิทยาลัย": [13.7725, 100.5158],
    "สมาคมใหหนำแห่งประเทศไทย": [13.7314, 100.5186],
    "สมาคมแต้จิ๋วแห่งประเทศไทย": [13.7125, 100.5283],
    "วัดใหม่ลำนกแขวก": [13.8055, 100.7712],
    "สวนป่าเฉลิมพระเกียรติใต้สะพานสมเด็จพระเจ้าตากสินมหาราช": [13.7188, 100.5133],
    "ตะวันนา บางกะปิ": [13.7658, 100.6425],
    "โลตัส พระราม 3": [13.6963, 100.5407],
    "สวนหลวงพระราม 8": [13.7695, 100.4984]
};

// Delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Fetch coordinates from Nominatim API
async function fetchCoordinates(queryName) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(queryName + ' Bangkok Thailand')}&limit=1`;

    const response = await fetch(url, {
        headers: {
            'User-Agent': 'BKK-Election-Map-Generator/1.0'
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data && data.length > 0) {
        return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }

    return null;
}

// Main function
async function generateData() {
    console.log('🚀 Starting data generation...\n');

    const results = [];
    let successCount = 0;
    let fallbackCount = 0;
    let apiCount = 0;
    let errorCount = 0;

    for (let i = 0; i < rawData.length; i++) {
        const item = rawData[i];
        console.log(`[${i + 1}/${rawData.length}] Processing: ${item.place}`);

        let lat, lon;

        // Check fallback first
        if (fallbackCoordinates[item.queryName]) {
            [lat, lon] = fallbackCoordinates[item.queryName];
            console.log(`  ✓ Using fallback coordinates`);
            fallbackCount++;
        } else {
            // Fetch from API
            try {
                const coords = await fetchCoordinates(item.queryName);
                if (coords) {
                    [lat, lon] = coords;
                    console.log(`  ✓ Fetched from API: ${lat}, ${lon}`);
                    apiCount++;
                } else {
                    console.log(`  ✗ Not found in API`);
                    errorCount++;
                }

                // Respect rate limit (1 request per second)
                await delay(1200);
            } catch (error) {
                console.error(`  ✗ Error: ${error.message}`);
                errorCount++;
            }
        }

        if (lat && lon) {
            successCount++;
        }

        results.push({
            index: i,
            district: item.district,
            place: item.place,
            queryName: item.queryName,
            area: item.area,
            lat: lat || null,
            lon: lon || null
        });
    }

    // Ensure output directory exists
    const outputDir = path.join(__dirname, '..', 'public', 'data');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Write to file
    const outputPath = path.join(outputDir, 'locations.json');
    fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf-8');

    console.log('\n📊 Summary:');
    console.log(`  Total: ${rawData.length}`);
    console.log(`  Success: ${successCount}`);
    console.log(`  - From fallback: ${fallbackCount}`);
    console.log(`  - From API: ${apiCount}`);
    console.log(`  Errors: ${errorCount}`);
    console.log(`\n✅ Data saved to: ${outputPath}`);
}

// Run
generateData().catch(console.error);
