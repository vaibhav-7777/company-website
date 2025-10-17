import { useState, useEffect } from 'react'
import { Employee } from '@prisma/client'

interface EmployeeTableProps {
  companyId: string
}

export function EmployeeTable({ companyId }: EmployeeTableProps) {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEmployees()
  }, [companyId])

  const fetchEmployees = async () => {
    try {
      const response = await fetch(`/api/employees?companyId=${companyId}`)
      const data = await response.json()
      setEmployees(data.employees)
    } catch (error) {
      console.error('Failed to fetch employees:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm font-semibold text-gray-600">
              Name
            </th>
            <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm font-semibold text-gray-600">
              Position
            </th>
            <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm font-semibold text-gray-600">
              Department
            </th>
            <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm font-semibold text-gray-600">
              Hire Date
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td className="px-6 py-4 border-b border-gray-300 text-sm">
                {employee.firstName} {employee.lastName}
              </td>
              <td className="px-6 py-4 border-b border-gray-300 text-sm">
                {employee.position}
              </td>
              <td className="px-6 py-4 border-b border-gray-300 text-sm">
                {employee.department}
              </td>
              <td className="px-6 py-4 border-b border-gray-300 text-sm">
                {new Date(employee.hireDate).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}