import React from 'react'
import "../styles/SearchResults.css"
import Product from '../components/Product'
import LoadingBox from "../components/LoadingBox"
import MessageBox from "../components/MessageBox"
import PriceCheckBox from '../components/PriceCheckBox'
import {prices} from "../data/priceRanges";
import useProductFilter from '../hooks/useProductFilter'


const CategoryBasedPage = (props) => {

    const category = props.match.params.cat;
    const { loading, error, handleFilters, clearFilters, filterProducts } = useProductFilter();

    const filtered = filterProducts((product) =>
        product.category.toLowerCase().includes(category.toLowerCase())
    );

    return (
        <div className="search-page-container">

            <div className="filter-options-container">
                <button className="clear-filter-btn" onClick={clearFilters}>
                    Clear filters
                </button>
                <h3>
                    Filter Price:
                </h3>

                <PriceCheckBox
                list={prices}
                handleFilters = {filters => handleFilters(filters)}
                />
                
            </div>

            <div className="search-page-product-container">
                {loading ? <LoadingBox />
                :
                error ? <MessageBox variant="danger">{error}</MessageBox>
                :
                (
                    <>
                    <h2 className="sec-title">Products under <span>{category}</span> category</h2>
                    <div className="search-product-container">

                        {filtered.map(filteredProduct => (
                                <Product key={filteredProduct._id} product={filteredProduct} />
                            ))
                        }
                    </div>
                    </>
                )
                }

            </div>
        </div>
    )
}

export default CategoryBasedPage
