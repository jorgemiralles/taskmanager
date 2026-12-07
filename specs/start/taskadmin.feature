Feature: Task management
  As a user
  I want to create, view, update and delete tasks
  So that I can keep track of my work

  Background:
    Given the following tasks exist:
      | title         | date       | description              | status      |
      | Buy groceries | 2027-01-15 | Milk, bread and eggs     | Pending     |
      | Write report  | 2027-01-20 | Quarterly results report | In Progress |

  Scenario: Create a task
    When I create a task with the following details:
      | title       | Call the dentist         |
      | date        | 2027-01-25               |
      | description | Book a yearly check-up   |
      | status      | Pending                  |
    Then the task list should contain 3 tasks
    And the task "Call the dentist" should have the following details:
      | date        | 2027-01-25             |
      | description | Book a yearly check-up |
      | status      | Pending                |

  Scenario: View all tasks
    When I view the task list
    Then I should see the following tasks:
      | title         | date       | description              | status      |
      | Buy groceries | 2027-01-15 | Milk, bread and eggs     | Pending     |
      | Write report  | 2027-01-20 | Quarterly results report | In Progress |

  Scenario: Update a task
    When I update the task "Buy groceries" with the following details:
      | title       | Buy weekly groceries        |
      | date        | 2027-01-16                  |
      | description | Milk, bread, eggs and fruit |
      | status      | Completed                   |
    Then the task "Buy weekly groceries" should have the following details:
      | date        | 2027-01-16                  |
      | description | Milk, bread, eggs and fruit |
      | status      | Completed                   |
    And the task list should not contain "Buy groceries"

  Scenario: Delete a task
    When I delete the task "Write report"
    Then the task list should contain 1 task
    And the task list should not contain "Write report"
