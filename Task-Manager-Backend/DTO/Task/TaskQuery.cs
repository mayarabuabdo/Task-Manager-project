namespace Task_Manager.DTO.Task
{
  public class TaskQuery
  {
    public int? id {  get; set; }
    public string? title { get; set; }
    public DateTime? createdAt { get; set; }

    public int? statusId { get; set; }

    public int? priorityId { get; set; }

    public int pageSize {  get; set; }
    public int pageNumber { get; set; }
    public string? sortColumn { get; set; }
    public bool ? sortAscending { get; set; } 
  }
}
