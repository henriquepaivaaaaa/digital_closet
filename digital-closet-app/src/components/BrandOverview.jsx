import { useEffect, useState } from "react";
import { IoChevronForward } from "react-icons/io5";

import "./BrandOverview.css";

const API_BASE = "http://127.0.0.1:5000";

function BrandOverview() {

    const [brands, setBrands] = useState([]);

    useEffect(() => {

        async function loadBrands() {

            try {

                const res = await fetch(`${API_BASE}/`);

                const data = await res.json();

                const items = data.items || [];

                const counts = {};

                items.forEach(item => {

                    if (!item.brand) return;

                    counts[item.brand] = (counts[item.brand] || 0) + 1;

                });

                const sortedBrands = Object.entries(counts)

                    .sort((a, b) => b[1] - a[1])

                    .map(([name, count]) => ({
                        name,
                        count
                    }));

                setBrands(sortedBrands);

            }

            catch (err) {

                console.error(err);

            }

        }

        loadBrands();

    }, []);

    return (

        <section className="brandOverview">

            <h2>Popular Brands</h2>

            <div className="brandGrid">

                {

                    brands.map((brand) => (

                        <div
                            className="brandCard"
                            key={brand.name}
                        >

                            <div>

                                <h3>{brand.name}</h3>

                                <p>{brand.count} item{brand.count !== 1 ? "s" : ""}</p>

                            </div>

                            <IoChevronForward />

                        </div>

                    ))

                }

            </div>

        </section>

    );

}

export default BrandOverview;