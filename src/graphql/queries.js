import { gql } from '@apollo/client';

//SliderBanner
export const GET_SLIDER_BANNER_DATA = gql`
  query GetSliderBannerData($id: String!) {
    getSliderBannerData(id: $id) {
      banner_id
      title
      banner_url
      description
      button_text
      button_url
      image_desktop
      image_tablet
      image_mobile
      align_text
      __typename
    }
  }
`;
export const GET_STORE_CONFIG_FULL_DATA = gql`
query GetStoreConfigFullData {
  storeConfig {
    homepage_slider_id
  }
}
`;


//brands
export const GET_FEATURED_BRANDS = gql`
  query getFeaturedBrandsList {
    brandList(filter: { is_parent_brand: { eq: "1" }, is_featured: { eq: "1" } }) {
      label
      value
      url_key
      img
      image
      featured_image
    }
  }
`;

//Trending categories.
export const GET_TRENDING_CATEGORIES = gql`
  query GetTrendingCategories($is_trending: String!) {
    categoryList(filters: {is_trending: {eq: $is_trending}}) {
      uid
      name
      url_path
      is_trending
      image
      hover_image
      __typename
    }
  }
`;


//Trending products
export const GET_ONLY_TRENDING_PRODUCTS = gql`
  query GetOnlyTrendingProducts($is_trending: String!) {
    products(filter: { is_trending: { eq: $is_trending } }) {
      page_info {
        total_pages
      }
      total_count
      items {
        uid
        name
        sku
        stock_status
        url_key
        image {
          url
          label
        }
        weight
        weight_unit
        is_trending
        rating_summary
        offer_text
        limited_offer
        newly_launched
        price_range {
          minimum_price {
            regular_price {
              value
              currency
            }
            final_price {
              value
              currency
            }
            discount {
              amount_off
              percent_off
            }
          }
        }
      }
    }
  }
`;


// Define the ProductsFragment
export const PRODUCTS_FRAGMENT = gql`
  fragment ProductsFragment on Products {
    items {
      id
      uid
      name
      newly_launched
      is_trending
      stock_status
      price_range {
        minimum_price {
          final_price {
            currency
            value
            __typename
          }
          regular_price {
            currency
            value
            __typename
          }
          __typename
        }
        __typename
      }
      sku
      small_image {
        url
        __typename
      }
      thumbnail {
        url
        label
        position
        disabled
        __typename
      }
      stock_status
      rating_summary
      __typename
      url_key
    }
    page_info {
      total_pages
      __typename
    }
    total_count
    __typename
  }
`;

// Define the GetNewlyLaunchedProducts query
export const GET_NEWLY_LAUNCHED_PRODUCTS = gql`
  query GetNewlyLaunchedProducts($pageSize: Int!, $currentPage: Int!, $filters: ProductAttributeFilterInput!) {
    products(pageSize: $pageSize, currentPage: $currentPage, filter: $filters) {
      ...ProductsFragment
      __typename
    }
  }
  ${PRODUCTS_FRAGMENT}
`;

//categorieslist
export const GET_CATEGORIES_SHORT = gql`
  query getCategoriesShort {
    categories {
      items {
        children {
          name
          uid
          url_key
          image
          hover_image
          is_trending
        }
      }
    }
  }
`;




//PLP page
export const GET_CATEGORIES = gql`
query GetCategories(
  $id: String!,
  $pageSize: Int!,
  $currentPage: Int!,
  $filters: ProductAttributeFilterInput!,
  $sort: ProductAttributeSortInput
) {
  categories(filters: { category_uid: { in: [$id] } }) {
    items {
      breadcrumbs {
        category_uid
        category_level
        category_name
        category_url_path
        __typename
      }
      uid
      ...CategoryFragment
      __typename
    }
    __typename
  }
  products(
    pageSize: $pageSize
    currentPage: $currentPage
    filter: $filters
    sort: $sort
  ) {
    aggregations {
      label
      count
      attribute_code
      options {
        label
        value
        count
        __typename
      }
      position
      __typename
    }
    sort_fields {
      default
      options {
        label
        value
        sort_type
        __typename
      }
      __typename
    }
    items {
      id
      uid
      name
      newly_launched
      is_trending
      meta_title
      weight
      sub_brand
      brand
      weight_unit
      display_weight_value
      meta_description
      categories {
        uid
        name
        url_key
        __typename
      }
      price_range {
        minimum_price {
          regular_price {
            value
            currency
            __typename
          }
          final_price {
            value
            currency
            __typename
          }
          discount {
            amount_off
            percent_off
            __typename
          }
          __typename
        }
        __typename
      }
      sku
      small_image {
        url
        __typename
      }
      stock_status
      available_qty
      rating_summary
      __typename
      url_key
    }
    page_info {
      total_pages
      __typename
    }
    total_count
    __typename
  }
}

fragment CategoryFragment on CategoryTree {
  uid
  id
  name
  url_key
  url_path
  image
  hover_image
  additional_image
  is_trending
  product_count
  meta_title
  meta_description
  description
  is_top_parent
  top_parent_id
  top_parent_name
  parent_id
  parent_name
  __typename
  children {
    name
    id
    uid
    url_key
    url_path
    image
    hover_image
    is_trending
    product_count
    description
    is_top_parent
    top_parent_id
    top_parent_name
    parent_id
    parent_name
    __typename
    children {
      name
      id
      uid
      url_key
      url_path
      image
      hover_image
      is_trending
      product_count
      description
      is_top_parent
      top_parent_id
      top_parent_name
      parent_id
      parent_name
      __typename
    }
  }
  __typename
}
  `;


  //location
  export const LOCATION_BY_PINCODE = gql`
  query LocationByPinCode($pincode: String, $city_name: String) {
    Location(pincode: $pincode, city_name: $city_name) {
      success
      data {
        store_code
        pincode
        location_name
        city_name
        state
        delivery_type
        is_shipping_applicable
        merichakki_available
        nammachakki_available
        vin_instance
        __typename
      }
      message
      __typename
    }
  }
`;