# ShopLab search and cart

## Application Overview

ShopLab is a local demo shop with a product search, filters and a one-item cart that accepts quantities 1 to 5.

## Test Scenarios

### 1. Search and cart

**Seed:** `tests/20-seed.spec.js`

#### 1.1. search for an existing product

**File:** `tests/agents/search-cart.spec.js`

**Steps:**
  1. Open the home page
  2. Type Mouse in the search box
  3. Click Search
    - expect: Exactly one product card, named Mouse

#### 1.2. empty search shows every product

**File:** `tests/agents/search-cart.spec.js`

**Steps:**
  1. Open the home page
  2. Type Mouse and click Search
  3. Clear the search box and click Search
    - expect: All three product cards are shown

#### 1.3. quantity 5 is accepted (upper boundary)

**File:** `tests/agents/search-cart.spec.js`

**Steps:**
  1. Open the home page
  2. Click 'Add to cart' on the Mouse card
  3. Set Quantity to 5 and click Update cart
    - expect: Quantity in cart is 5
    - expect: Total is Rs. 7,500

#### 1.4. quantity 6 is rejected (above upper boundary)

**File:** `tests/agents/search-cart.spec.js`

**Steps:**
  1. Open the home page
  2. Click 'Add to cart' on the Mouse card
  3. Set Quantity to 6 and click Update cart
    - expect: Error says the quantity must be from 1 to 5
    - expect: Total stays Rs. 1,500

#### 1.5. quantity 0 is rejected (below lower boundary)

**File:** `tests/agents/search-cart.spec.js`

**Steps:**
  1. Open the home page
  2. Click 'Add to cart' on the Mouse card
  3. Set Quantity to 0 and click Update cart
    - expect: Error says the quantity must be from 1 to 5
    - expect: Quantity in cart stays 1
