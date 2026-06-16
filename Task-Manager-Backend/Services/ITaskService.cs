using Task_Manager.DTO;
using Task_Manager.DTO.Task;

namespace Task_Manager.Services
{
  public interface ITaskService
  {
    Task<APIResponse> creatTask(TaskCreate task);
    Task<APIResponse> deleteTask(int taskId);
    Task<APIResponse> getTask(TaskQuery taskQuery);
    Task<APIResponse> UpdateTask(TaskCreate task);
    Task<APIResponse> getById(int taskId);
  }
}
