import requests
import sys
import json
from datetime import datetime

class TrustNestAPITester:
    def __init__(self, base_url="https://trustnest-ui-1.preview.emergentagent.com"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []
        self.test_user_id = None
        self.test_property_id = None

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": name,
            "status": "PASS" if success else "FAIL",
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status_icon = "✅" if success else "❌"
        print(f"{status_icon} {name}: {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}"
            
            if success:
                try:
                    response_data = response.json()
                    details += f" | Response: {json.dumps(response_data, indent=2)[:200]}..."
                    self.log_test(name, True, details)
                    return True, response_data
                except:
                    details += " | Response: Non-JSON"
                    self.log_test(name, True, details)
                    return True, {}
            else:
                try:
                    error_data = response.json()
                    details += f" | Error: {error_data}"
                except:
                    details += f" | Error: {response.text[:100]}"
                self.log_test(name, False, details)
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_api_health(self):
        """Test API health endpoint"""
        return self.run_test("API Health Check", "GET", "", 200)

    def test_signup(self):
        """Test user signup"""
        test_user_data = {
            "name": "Test User",
            "email": "test@example.com",
            "password": "password123",
            "role": "user"
        }
        
        success, response = self.run_test(
            "User Signup", 
            "POST", 
            "auth/signup", 
            200, 
            test_user_data
        )
        
        if success and 'id' in response:
            self.test_user_id = response['id']
        
        return success

    def test_login(self):
        """Test user login"""
        login_data = {
            "email": "test@example.com",
            "password": "password123"
        }
        
        success, response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            login_data
        )
        
        if success and 'token' in response:
            self.token = response['token']
            return True
        return False

    def test_get_properties(self):
        """Test get all properties"""
        return self.run_test("Get All Properties", "GET", "properties", 200)

    def test_get_properties_with_filters(self):
        """Test get properties with filters"""
        success1, _ = self.run_test(
            "Get Properties by City", 
            "GET", 
            "properties?city=New York", 
            200
        )
        
        success2, _ = self.run_test(
            "Get Properties by Price Range", 
            "GET", 
            "properties?min_price=1000&max_price=3000", 
            200
        )
        
        success3, _ = self.run_test(
            "Get Properties by Type", 
            "GET", 
            "properties?property_type=Apartment", 
            200
        )
        
        success4, _ = self.run_test(
            "Get Properties by Bedrooms", 
            "GET", 
            "properties?bedrooms=2", 
            200
        )
        
        return success1 and success2 and success3 and success4

    def test_create_property(self):
        """Test create property"""
        property_data = {
            "title": "Test Property",
            "description": "A beautiful test property",
            "location": "123 Test Street",
            "city": "Test City",
            "price": 2500.0,
            "property_type": "Apartment",
            "bedrooms": 2,
            "bathrooms": 2,
            "area": 1200.0,
            "amenities": ["WiFi", "Parking", "Gym"],
            "images": ["https://example.com/image1.jpg"],
            "owner_name": "Test Owner",
            "owner_email": "owner@example.com",
            "owner_phone": "+1234567890"
        }
        
        success, response = self.run_test(
            "Create Property",
            "POST",
            "properties",
            200,
            property_data
        )
        
        if success and 'id' in response:
            self.test_property_id = response['id']
        
        return success

    def test_get_property_by_id(self):
        """Test get property by ID"""
        if not self.test_property_id:
            # Try to get any property first
            success, response = self.run_test("Get Properties for ID Test", "GET", "properties", 200)
            if success and response and len(response) > 0:
                self.test_property_id = response[0]['id']
            else:
                self.log_test("Get Property by ID", False, "No property ID available")
                return False
        
        return self.run_test(
            "Get Property by ID",
            "GET",
            f"properties/{self.test_property_id}",
            200
        )[0]

    def test_ai_scoring(self):
        """Test AI scoring endpoint"""
        if not self.test_property_id:
            # Try to get any property first
            success, response = self.run_test("Get Properties for AI Test", "GET", "properties", 200)
            if success and response and len(response) > 0:
                self.test_property_id = response[0]['id']
            else:
                self.log_test("AI Scoring", False, "No property ID available")
                return False
        
        ai_request = {
            "property_id": self.test_property_id
        }
        
        return self.run_test(
            "AI Scoring",
            "POST",
            "predict",
            200,
            ai_request
        )[0]

    def test_owner_properties(self):
        """Test get owner properties"""
        if not self.test_user_id:
            self.test_user_id = "mock_owner_id"
        
        return self.run_test(
            "Get Owner Properties",
            "GET",
            f"properties/owner/{self.test_user_id}",
            200
        )[0]

    def test_invalid_endpoints(self):
        """Test invalid endpoints return proper errors"""
        success1, _ = self.run_test(
            "Invalid Property ID",
            "GET",
            "properties/invalid-id",
            404
        )
        
        success2, _ = self.run_test(
            "Invalid Login",
            "POST",
            "auth/login",
            401,
            {"email": "invalid@example.com", "password": "wrongpassword"}
        )
        
        return success1 and success2

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting TrustNest API Tests...")
        print("=" * 50)
        
        # Test API health
        self.test_api_health()
        
        # Test authentication
        self.test_signup()
        self.test_login()
        
        # Test properties
        self.test_get_properties()
        self.test_get_properties_with_filters()
        self.test_create_property()
        self.test_get_property_by_id()
        
        # Test AI features
        self.test_ai_scoring()
        
        # Test owner features
        self.test_owner_properties()
        
        # Test error handling
        self.test_invalid_endpoints()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print(f"❌ {self.tests_run - self.tests_passed} tests failed")
            return 1

def main():
    tester = TrustNestAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())