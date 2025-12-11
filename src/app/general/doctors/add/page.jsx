import DuplicateLayout from '@/app/duplicateLayout';
import ModuleTestPage from '@/components/shared/ModuleTestPage'
export default function Page() {
  return (
    <DuplicateLayout
      title="Add Doctor"
      description="Add new doctor to system"
      icon="👨‍⚕️"
      
    >
       
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">👨‍⚕️ Add Doctor</h1>
        <p className="text-gray-600 mt-1">Add a new doctor to the system</p>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-lg">
        <form className="grid gap-4">
          <div className="grid gap-1">
            <label className="font-medium">Name</label>
            <input
              type="text"
              className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              placeholder="Dr. John Doe"
            />
          </div>

          <div className="grid gap-1">
            <label className="font-medium">Specialization</label>
            <input
              type="text"
              className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              placeholder="Cardiologist, Neurologist..."
            />
          </div>

          <div className="grid gap-1">
            <label className="font-medium">Phone</label>
            <input
              type="number"
              className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              placeholder="9876543210"
            />
          </div>

          <div className="grid gap-1">
            <label className="font-medium">Email</label>
            <input
              type="email"
              className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              placeholder="doctor@example.com"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-fit mt-3"
          >
            Add Doctor
          </button>
        </form>
      </div>
    </div>
 
        </DuplicateLayout>
  );
}
