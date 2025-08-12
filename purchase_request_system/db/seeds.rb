# Create users
admin = User.create!(
  name: "Admin User",
  email: "admin@company.com",
  role: :admin
)

manager = User.create!(
  name: "Manager User",
  email: "manager@company.com",
  role: :manager
)

employee = User.create!(
  name: "Employee User",
  email: "employee@company.com",
  role: :employee
)

# Create sample purchase requests
PurchaseRequest.create!(
  title: "Office Supplies",
  description: "Pens, papers, and other office supplies",
  amount: 150.50,
  user: employee,
  requested_at: 2.days.ago,
  status: :pending
)

PurchaseRequest.create!(
  title: "Laptop Upgrade",
  description: "New laptop for development work",
  amount: 2500.00,
  user: employee,
  requested_at: 1.day.ago,
  status: :approved,
  approved_at: Time.current,
  approved_by: manager
)

puts "Seed data created successfully!"
